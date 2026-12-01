#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use std::fs;
use std::path::PathBuf;

fn main() {
    install_panic_hook();

    if std::env::args().any(|arg| arg == "--self-test") {
        match flashcards_desktop_lib::self_test() {
            Ok(message) => {
                println!("{message}");
                std::process::exit(0);
            }
            Err(error) => {
                eprintln!("self-test failed: {error}");
                std::process::exit(1);
            }
        }
    }

    flashcards_desktop_lib::run();
}

/// A failed WebView2 start otherwise exits silently (no console in release).
/// Write a crash log and show a native message box so failures are visible.
fn install_panic_hook() {
    std::panic::set_hook(Box::new(|info| {
        let text = format!(
            "Flashcards could not start.\n\n{info}\n\nA log was written to the app data folder."
        );
        if let Some(dir) = app_dir() {
            let _ = fs::create_dir_all(&dir);
            let _ = fs::write(dir.join("crash.log"), &text);
        }
        show_error(&text);
    }));
}

fn app_dir() -> Option<PathBuf> {
    std::env::var_os("APPDATA").map(|base| PathBuf::from(base).join("com.teodor.flashcards"))
}

#[cfg(windows)]
fn show_error(message: &str) {
    use std::ptr::null_mut;
    use windows_sys::Win32::UI::WindowsAndMessaging::{MessageBoxW, MB_ICONERROR, MB_OK};

    let wide: Vec<u16> = message.encode_utf16().chain(std::iter::once(0)).collect();
    let title: Vec<u16> = "Flashcards".encode_utf16().chain(std::iter::once(0)).collect();
    unsafe {
        MessageBoxW(null_mut(), wide.as_ptr(), title.as_ptr(), MB_OK | MB_ICONERROR);
    }
}

#[cfg(not(windows))]
fn show_error(message: &str) {
    eprintln!("{message}");
}
