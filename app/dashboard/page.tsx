import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
export default async function Dashboard() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  const [{ count: students }, { count: classes }, { count: meetings }, { data: profile }] = await Promise.all([
    supabase.from("students").select("*", { count: "exact", head: true }).eq("is_active", true),
    supabase.from("classes").select("*", { count: "exact", head: true }),
    supabase.from("meetings").select("*", { count: "exact", head: true }),
    supabase.from("profiles").select("full_name, role").eq("id", user.id).single()
  ]);
  const { data: recent } = await supabase.from("meetings").select("id, title, meeting_date, classes(name)").order("meeting_date", { ascending: false }).limit(8);
  return <main className="shell">
    <header className="top"><div><div className="brandname">SALAM GLOBAL CAREER</div><h1>Persiapan Program Kerja ke Jepang</h1></div><div className="user">{profile?.full_name || user.email}<span>{profile?.role || "Pengguna"}</span><form action="/api/logout" method="post"><button className="linkbtn">Keluar</button></form></div></header>
    <section className="welcome"><div><p className="eyebrow">DASHBOARD</p><h2>Selamat datang, {profile?.full_name || "Pengguna"}!</h2><p className="muted">Ringkasan data pelatihan bahasa Jepang.</p></div></section>
    <section className="stats">
      <article className="stat"><span>Siswa aktif</span><b>{students ?? 0}</b></article>
      <article className="stat"><span>Total kelas</span><b>{classes ?? 0}</b></article>
      <article className="stat"><span>Total pertemuan</span><b>{meetings ?? 0}</b></article>
    </section>
    <section className="panel"><div className="panelhead"><h3>Pertemuan terbaru</h3><span>Data dari database online</span></div>
      {recent?.length ? <div className="tablewrap"><table><thead><tr><th>Materi / Bab</th><th>Kelas</th><th>Tanggal</th></tr></thead><tbody>{recent.map((m: any)=><tr key={m.id}><td>{m.title}</td><td>{Array.isArray(m.classes)?m.classes[0]?.name:m.classes?.name || "-"}</td><td>{m.meeting_date}</td></tr>)}</tbody></table></div> : <p className="empty">Belum ada pertemuan. Admin dapat menambahkan data setelah database disiapkan.</p>}
    </section>
    <p className="foot">PT SALAM GLOBAL TALENTA · www.sgtinstitute.com</p>
  </main>;
}
