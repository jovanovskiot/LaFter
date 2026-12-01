mod commands;
mod storage;

use commands::AppState;
use storage::Storage;
use tauri::menu::{MenuBuilder, MenuItemBuilder, PredefinedMenuItem, SubmenuBuilder};
use tauri::{Emitter, Manager};

/// Exercised by `flashcards-desktop.exe --self-test` so the storage layer can be
/// verified without opening a window (useful in CI and remote sessions).
pub fn self_test() -> Result<String, String> {
    let base = std::env::current_exe()
        .map_err(|err| format!("current exe: {err}"))?
        .parent()
        .map(|dir| dir.to_path_buf())
        .unwrap_or_else(|| std::env::current_dir().unwrap_or_default())
        .join("flashcards-self-test");
    let _ = std::fs::remove_dir_all(&base);

    let storage = Storage::new(base.clone()).map_err(|err| format!("create storage: {err}"))?;
    let mut entries = std::collections::HashMap::new();
    entries.insert(
        "flashcards-mathjax.library.v1".to_string(),
        "{\"version\":2}".to_string(),
    );
    storage.save(&entries)?;
    let loaded = storage.load()?;
    if loaded != entries {
        return Err("entry round-trip mismatch".into());
    }
    let _ = std::fs::remove_dir_all(&base);
    Ok("self-test ok: storage round-trip and backup rotation".into())
}

pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_single_instance::init(|app, _args, _cwd| {
            if let Some(window) = app.get_webview_window("main") {
                let _ = window.set_focus();
            }
        }))
        .plugin(tauri_plugin_dialog::init())
        .setup(|app| {
            let data_dir = app
                .path()
                .app_data_dir()
                .map_err(|err| format!("app data dir: {err}"))?;
            let storage = Storage::new(data_dir).map_err(|err| format!("storage: {err}"))?;
            app.manage(AppState { storage });

            let file_menu = SubmenuBuilder::new(app, "File")
                .item(
                    &MenuItemBuilder::with_id("new-session", "New Session")
                        .accelerator("CmdOrCtrl+N")
                        .build(app)?,
                )
                .separator()
                .item(
                    &MenuItemBuilder::with_id("import", "Import…")
                        .accelerator("CmdOrCtrl+O")
                        .build(app)?,
                )
                .separator()
                .item(&MenuItemBuilder::with_id("export-md", "Export Markdown").build(app)?)
                .item(&MenuItemBuilder::with_id("export-zip", "Export Session ZIP").build(app)?)
                .item(&MenuItemBuilder::with_id("export-pdf", "Export PDF").build(app)?)
                .item(&MenuItemBuilder::with_id("export-qr", "Export Session as QR…").build(app)?)
                .item(
                    &MenuItemBuilder::with_id("portable-copy", "Save Portable Copy")
                        .accelerator("CmdOrCtrl+Shift+S")
                        .build(app)?,
                )
                .separator()
                .item(&MenuItemBuilder::with_id("open-data", "Open Data Folder").build(app)?)
                .separator()
                .item(&PredefinedMenuItem::close_window(app, None)?)
                .item(&PredefinedMenuItem::quit(app, None)?)
                .build()?;

            let edit_menu = SubmenuBuilder::new(app, "Edit")
                .item(&PredefinedMenuItem::undo(app, None)?)
                .item(&PredefinedMenuItem::redo(app, None)?)
                .separator()
                .item(&PredefinedMenuItem::cut(app, None)?)
                .item(&PredefinedMenuItem::copy(app, None)?)
                .item(&PredefinedMenuItem::paste(app, None)?)
                .item(&PredefinedMenuItem::select_all(app, None)?)
                .build()?;

            let view_menu = SubmenuBuilder::new(app, "View")
                .item(&MenuItemBuilder::with_id("toggle-source", "Toggle Source").build(app)?)
                .item(&MenuItemBuilder::with_id("toggle-contents", "Toggle Contents").build(app)?)
                .separator()
                .item(
                    &MenuItemBuilder::with_id("print", "Print…")
                        .accelerator("CmdOrCtrl+P")
                        .build(app)?,
                )
                .build()?;

            let menu = MenuBuilder::new(app)
                .items(&[&file_menu, &edit_menu, &view_menu])
                .build()?;
            app.set_menu(menu)?;
            Ok(())
        })
        .on_menu_event(|app, event| {
            let id = event.id().as_ref().to_string();
            let _ = app.emit("menu", id);
        })
        .invoke_handler(tauri::generate_handler![
            commands::load_entries,
            commands::save_entries,
            commands::save_binary,
            commands::set_title,
            commands::open_data_folder
        ])
        .run(tauri::generate_context!())
        .expect("error while running the flashcards app");
}
