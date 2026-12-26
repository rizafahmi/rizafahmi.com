---
title: "Sederhanakan diff agar kode lebih ringkas"
slug: "sederhanakan-diff-perubahan"
category: "review"
order: 3
date: 2026-12-26
status: "Contoh prompt"
attribution: "Mitchell Hashimoto · The Peterman Pod"
sourceUrl: "https://www.youtube.com/watch?v=qHrXR1KYVjg&t=1651s"
sourceLabel: "Sumber asli"
description: "Tinjau ulang diff perubahan untuk memangkas validasi berlebihan, helper sekali pakai, abstraksi terlalu umum, dan pengujian redundan agar menghasilkan kode lebih ringkas."
keywords:
  - diff
  - simplification
  - code-review
  - refactoring
  - mitchell-hashimoto
prompt: |
  Now do a pass through this diff and look for any simplification opportunities (result in net less code). We want to avoid overdefensive validations that are already asserted ahead of time or result in acceptable errors downstream. We want to avoid overly generalized functions or small one-time-use helpers. We want to avoid tests that are redundant or not valuable enough. There may be none. If so, just say so.
---

**Konteks:** Diambil dari catatan *"goated prompts"* milik Mitchell Hashimoto pada wawancara [How To Be A Great Engineer In The AI Era](https://www.youtube.com/watch?v=qHrXR1KYVjg&t=1651s) bersama Ryan Peterman. Cocok dijalankan tepat setelah *coding agent* selesai mengerjakan perubahan dan sebelum melakukan *commit* atau membuka *pull request*.

**Fokus penyederhanaan:**

1. **Validasi berlebihan:** Menghapus pengecekan defensif untuk kondisi yang sudah dipastikan sebelumnya atau sudah ditangani dengan aman di tahap berikutnya.
2. **Abstraksi dan *helper* semu:** Menghilangkan fungsi yang terlalu digeneralisasi atau *helper* kecil yang hanya dipakai sekali.
3. **Pengujian redundan:** Memangkas tes yang mengulang cakupan yang sama atau tidak memberi nilai tambah nyata.

**Catatan:** Kalimat penutup *"There may be none. If so, just say so."* sangat penting agar model tidak merasa terpaksa mengarang perubahan baru ketika *diff* yang ada memang sudah cukup bersih.
