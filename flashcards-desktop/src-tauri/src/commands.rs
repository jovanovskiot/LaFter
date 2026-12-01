use std::collections::HashMap;

use base64::{engine::general_purpose::STANDARD, Engine as _};
use tauri::{Manager, State};
use tauri_plugin_dialog::DialogExt;

use crate::storage::Storage;

pub struct AppState {
    pub storage: Storage,
}

#[tauri::command]
pub fn load_entries(state: State<'_, AppState>) -> Result<HashMap<String, String>, String> {
    state.storage.load()
}

#[tauri::command]
pub fn save_entries(
    state: State<'_, AppState>,
    entries: HashMap<String, String>,
) -> Result<(), String> {
    state.storage.save(&entries)
}

#[tauri::command]
pub async fn save_binary(
    app: tauri::AppHandle,
    suggested: String,
    data: String,
) -> Result<Option<String>, String> {
    let bytes = STANDARD
        .decode(data.as_bytes())
        .map_err(|err| format!("decode base64: {err}"))?;

    let picked = tauri::async_runtime::spawn_blocking(move || {
        app.dialog()
            .file()
            .set_file_name(&suggested)
            .blocking_save_file()
    })
    .await
    .map_err(|err| format!("dialog task: {err}"))?;

    let Some(file_path) = picked else {
        return Ok(None);
    };

    let target = file_path.to_string();
    std::fs::write(&target, bytes).map_err(|err| format!("write {target}: {err}"))?;
    Ok(Some(target))
}

#[tauri::command]
pub fn set_title(window: tauri::WebviewWindow, title: String) -> Result<(), String> {
    window.set_title(&title).map_err(|err| err.to_string())
}

#[tauri::command]
pub fn open_data_folder(app: tauri::AppHandle) -> Result<(), String> {
    let root = app.state::<AppState>().storage.root().to_path_buf();

    #[cfg(windows)]
    {
        std::process::Command::new("explorer")
            .arg(&root)
            .spawn()
            .map_err(|err| format!("open {}: {err}", root.display()))?;
    }
    #[cfg(not(windows))]
    {
        let opener = if cfg!(target_os = "macos") { "open" } else { "xdg-open" };
        std::process::Command::new(opener)
            .arg(&root)
            .spawn()
            .map_err(|err| format!("open {}: {err}", root.display()))?;
    }

    Ok(())
}
