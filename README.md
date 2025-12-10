# To-Do List App with Priority Feature

Aplikasi To-Do List dengan fitur **Todo Priority** menggunakan Vue 3, Vue Router, dan Pinia.

## 🎬 Video Presentasi

> **Link Loom:** https://www.loom.com/share/edd9133b3a374b98aca314939a97a530

---

## ✨ Fitur Baru: Todo Priority

Fitur untuk mengkategorikan tugas berdasarkan tingkat prioritas.

### Cara Penggunaan:

1. **Tambah Todo dengan Priority** - Pilih level priority (High/Medium/Low) saat membuat todo baru
2. **Lihat Badge Priority** - Setiap todo menampilkan badge warna sesuai prioritasnya
3. **Filter by Priority** - Akses `/priority/high`, `/priority/medium`, atau `/priority/low`

### Teknologi yang Digunakan:

- **Pinia** - State management untuk menyimpan dan filter todos
- **Vue Router** - Dynamic routing dengan parameter `:level`

---

## 📁 File yang Dimodifikasi

| File                        | Perubahan                                  |
| --------------------------- | ------------------------------------------ |
| `src/stores/todos.js`       | Getters baru untuk filter by priority      |
| `src/router.js`             | Dynamic route `/priority/:level`           |
| `src/views/Priority.vue`    | **FILE BARU** - View untuk filter priority |
| `src/views/Todo.vue`        | Dropdown priority & badge icon             |
| `src/components/Header.vue` | Dropdown navigasi priority                 |

---

## 🚀 Project Setup

```sh
npm install
```

### Development

```sh
npm run dev
```

### Production Build

```sh
npm run build
```

### Lint

```sh
npm run lint
```
