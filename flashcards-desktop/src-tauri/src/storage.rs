use std::collections::HashMap;
use std::fs;
use std::path::{Path, PathBuf};
use std::time::{SystemTime, UNIX_EPOCH};

const ENTRIES_FILE: &str = "entries.json";
const BACKUP_DIR: &str = "backups";
const MAX_BACKUPS: usize = 10;

/// Owns the on-disk representation of the frontend's key/value storage.
///
/// The web app addresses everything through `flashcards-mathjax.*` keys. On the
/// desktop those entries live in one JSON file, written atomically and backed up
/// before every change.
pub struct Storage {
    root: PathBuf,
}

impl Storage {
    pub fn new(root: PathBuf) -> std::io::Result<Self> {
        fs::create_dir_all(root.join(BACKUP_DIR))?;
        Ok(Self { root })
    }

    pub fn root(&self) -> &Path {
        &self.root
    }

    fn entries_path(&self) -> PathBuf {
        self.root.join(ENTRIES_FILE)
    }

    fn backup_dir(&self) -> PathBuf {
        self.root.join(BACKUP_DIR)
    }

    /// Load every stored entry. Corrupt JSON is quarantined instead of thrown
    /// away so the user can recover it manually; the app then starts empty.
    pub fn load(&self) -> Result<HashMap<String, String>, String> {
        let path = self.entries_path();
        if !path.exists() {
            return Ok(HashMap::new());
        }
        let raw = fs::read_to_string(&path).map_err(|err| format!("read {}: {err}", path.display()))?;
        match serde_json::from_str::<HashMap<String, String>>(&raw) {
            Ok(entries) => Ok(entries),
            Err(err) => {
                let quarantine = self
                    .root
                    .join(format!("entries.corrupt-{}.json", timestamp_millis()));
                let _ = fs::rename(&path, &quarantine);
                Err(format!(
                    "entries.json was invalid ({err}); moved to {}",
                    quarantine.display()
                ))
            }
        }
    }

    pub fn save(&self, entries: &HashMap<String, String>) -> Result<(), String> {
        let json = serde_json::to_vec_pretty(entries).map_err(|err| format!("serialize: {err}"))?;
        if self.entries_path().exists() {
            self.rotate_backup()?;
        }
        write_atomic(&self.entries_path(), &json).map_err(|err| {
            format!(
                "write {}: {err}",
                self.entries_path().display()
            )
        })
    }

    fn rotate_backup(&self) -> Result<(), String> {
        let source = self.entries_path();
        let stamp = timestamp_millis();
        let target = self.backup_dir().join(format!("entries-{stamp}.json"));
        fs::copy(&source, &target)
            .map_err(|err| format!("backup {}: {err}", target.display()))?;
        prune_old_backups(&self.backup_dir(), MAX_BACKUPS);
        Ok(())
    }
}

fn prune_old_backups(dir: &Path, keep: usize) {
    let mut files: Vec<PathBuf> = match fs::read_dir(dir) {
        Ok(entries) => entries
            .filter_map(|entry| entry.ok())
            .map(|entry| entry.path())
            .filter(|path| {
                path.file_name()
                    .and_then(|name| name.to_str())
                    .map(|name| name.starts_with("entries-") && name.ends_with(".json"))
                    .unwrap_or(false)
            })
            .collect(),
        Err(_) => return,
    };
    if files.len() <= keep {
        return;
    }
    files.sort();
    let remove_count = files.len() - keep;
    for path in files.into_iter().take(remove_count) {
        let _ = fs::remove_file(path);
    }
}

pub fn write_atomic(path: &Path, bytes: &[u8]) -> std::io::Result<()> {
    let tmp = path.with_extension("tmp");
    fs::write(&tmp, bytes)?;
    // std::fs::rename replaces an existing file on Windows (MOVEFILE_REPLACE_EXISTING).
    fs::rename(&tmp, path)
}

pub fn timestamp_millis() -> u128 {
    SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|duration| duration.as_millis())
        .unwrap_or(0)
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::sync::atomic::{AtomicUsize, Ordering};

    static COUNTER: AtomicUsize = AtomicUsize::new(0);

    fn scratch_dir() -> PathBuf {
        let base = PathBuf::from(env!("CARGO_MANIFEST_DIR"))
            .join("target")
            .join("test-scratch");
        fs::create_dir_all(&base).expect("scratch root");
        let dir = base.join(format!(
            "{}-{}",
            timestamp_millis(),
            COUNTER.fetch_add(1, Ordering::SeqCst)
        ));
        fs::create_dir_all(&dir).expect("scratch dir");
        dir
    }

    fn storage() -> (PathBuf, Storage) {
        let dir = scratch_dir();
        let storage = Storage::new(dir.clone()).expect("storage");
        (dir, storage)
    }

    #[test]
    fn round_trips_entries() {
        let (_dir, storage) = storage();
        let mut entries = HashMap::new();
        entries.insert("flashcards-mathjax.library.v1".into(), "{\"version\":2}".into());
        storage.save(&entries).expect("save");
        let loaded = storage.load().expect("load");
        assert_eq!(loaded, entries);
    }

    #[test]
    fn keeps_a_backup_per_save() {
        let (_dir, storage) = storage();
        let mut entries = HashMap::new();
        entries.insert("a".into(), "1".into());
        storage.save(&entries).expect("first save");
        entries.insert("a".into(), "2".into());
        storage.save(&entries).expect("second save");
        let backups: Vec<_> = fs::read_dir(storage.backup_dir())
            .expect("backups")
            .filter_map(|entry| entry.ok())
            .collect();
        assert_eq!(backups.len(), 1);
    }

    #[test]
    fn quarantines_corrupt_entries() {
        let (dir, storage) = storage();
        fs::write(dir.join(ENTRIES_FILE), "{not json").expect("write");
        assert!(storage.load().is_err());
        assert!(!dir.join(ENTRIES_FILE).exists());
        let quarantined: Vec<_> = fs::read_dir(&dir)
            .expect("dir")
            .filter_map(|entry| entry.ok())
            .filter(|entry| {
                entry
                    .file_name()
                    .to_str()
                    .map(|name| name.starts_with("entries.corrupt-"))
                    .unwrap_or(false)
            })
            .collect();
        assert_eq!(quarantined.len(), 1);
    }

    #[test]
    fn prunes_backups() {
        let (_dir, storage) = storage();
        let mut entries = HashMap::new();
        entries.insert("k".into(), "v".into());
        for _ in 0..(MAX_BACKUPS + 5) {
            storage.save(&entries).expect("save");
        }
        let backups = fs::read_dir(storage.backup_dir())
            .expect("backups")
            .filter_map(|entry| entry.ok())
            .count();
        assert!(backups <= MAX_BACKUPS, "kept {backups} backups");
    }
}
