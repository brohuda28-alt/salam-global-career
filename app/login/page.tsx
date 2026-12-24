import { login } from "./actions";
export default function LoginPage() {
  return <main className="auth-wrap"><section className="auth-card">
    <img src="/logo.png" alt="Salam Global Career" className="logo"/>
    <p className="eyebrow">PT SALAM GLOBAL TALENTA</p>
    <h1>Persiapan Program Kerja ke Jepang</h1>
    <p className="muted">Masuk untuk mengelola data siswa dan absensi pertemuan.</p>
    <form action={login} className="form">
      <label>Email<input name="email" type="email" placeholder="nama@sgtinstitute.com" required/></label>
      <label>Password<input name="password" type="password" placeholder="Password" required/></label>
      <button className="button" type="submit">Masuk</button>
    </form>
    <p className="tiny">Akun dibuat oleh administrator. Pendaftaran mandiri dinonaktifkan.</p>
  </section></main>;
}
