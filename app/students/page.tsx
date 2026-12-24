
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

async function addStudent(formData: FormData) {
  "use server";

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (profile?.role !== "admin") {
    throw new Error("Hanya admin yang dapat menambahkan siswa.");
  }

  const student = {
    student_number: String(formData.get("student_number") || "").trim(),
    full_name: String(formData.get("full_name") || "").trim(),
    phone: String(formData.get("phone") || "").trim() || null,
    class_id: String(formData.get("class_id") || "") || null,
    program: String(formData.get("program") || "").trim() || null,
    japanese_level: String(formData.get("japanese_level") || "").trim() || null,
  };

  if (!student.student_number || !student.full_name) {
    throw new Error("Nomor induk dan nama siswa wajib diisi.");
  }

  const { error } = await supabase.from("students").insert(student);

  if (error) throw new Error(error.message);

  revalidatePath("/students");
}

export default async function StudentsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: classes } = await supabase
    .from("classes")
    .select("id, name")
    .order("name");

  const { data: students } = await supabase
    .from("students")
    .select("id, student_number, full_name, phone, program, japanese_level, classes(name)")
    .eq("is_active", true)
    .order("full_name");

  return (
    <main className="shell">
      <header className="top">
        <div>
          <div className="brandname">SALAM GLOBAL CAREER</div>
          <h1>Data Siswa</h1>
        </div>
        <a href="/dashboard">Kembali ke Dashboard</a>
      </header>

      <section className="panel">
        <h3>Tambah Siswa Baru</h3>
        <form action={addStudent} className="form">
          <label>
            Nomor Induk Siswa *
            <input name="student_number" required placeholder="Contoh: SGC001" />
          </label>

          <label>
            Nama Lengkap *
            <input name="full_name" required placeholder="Nama siswa" />
          </label>

          <label>
            Nomor Telepon
            <input name="phone" placeholder="Opsional" />
          </label>

          <label>
            Kelas
            <select name="class_id" defaultValue="">
              <option value="">Pilih kelas (opsional)</option>
              {classes?.map((item) => (
                <option key={item.id} value={item.id}>{item.name}</option>
              ))}
            </select>
          </label>

          <label>
            Program
            <input name="program" placeholder="Contoh: Tokutei Ginou" />
          </label>

          <label>
            Level Bahasa Jepang
            <input name="japanese_level" placeholder="Contoh: N4 / N5" />
          </label>

          <button className="button" type="submit">Simpan Siswa</button>
        </form>
      </section>

      <section className="panel">
        <div className="panelhead">
          <h3>Daftar Siswa</h3>
          <span>{students?.length || 0} siswa aktif</span>
        </div>

        <div className="tablewrap">
          <table>
            <thead>
              <tr>
                <th>No.</th>
                <th>Nama Siswa</th>
                <th>Nomor Induk</th>
                <th>Kelas</th>
                <th>Program</th>
                <th>Level</th>
              </tr>
            </thead>
            <tbody>
              {students?.map((student, index) => (
                <tr key={student.id}>
                  <td>{index + 1}</td>
                  <td>{student.full_name}</td>
                  <td>{student.student_number}</td>
                  <td>
                    {Array.isArray(student.classes)
                      ? student.classes[0]?.name || "-"
                      : student.classes?.name || "-"}
                  </td>
                  <td>{student.program || "-"}</td>
                  <td>{student.japanese_level || "-"}</td>
                </tr>
              ))}
              {!students?.length && (
                <tr>
                  <td colSpan={6}>Belum ada data siswa.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <p className="foot">
        PT SALAM GLOBAL TALENTA · www.sgtinstitute.com
      </p>
    </main>
  );
}

