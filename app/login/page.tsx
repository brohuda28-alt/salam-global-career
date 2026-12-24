import { login } from "./actions";

export default function LoginPage() {
  return (
    <main className="auth-wrap">
      <section className="auth-card">
        <img
          src="/logo.png"
          alt="Salam Global Career"
          style={{
            width: "100%",
            maxWidth: "280px",
            height: "auto",
            maxHeight: "150px",
            objectFit: "contain",
            display: "block",
            margin: "0 auto 20px",
          }}
        />

        <p className="eyebrow">PT SALAM GLOBAL TALENTA</p>

        <h1>
          Persiapan Program Kerja
          <br />
          ke Jepang
        </h1>

        <p className="muted">
          Sistem pengelolaan data siswa dan absensi pertemuan.
        </p>

        <form action={login} className="form">
          <label>
            Email
            <input
              name="email"
              type="email"
              placeholder="nama@sgtinstitute.com"
              required
            />
          </label>

          <label>
            Password
            <input
              name="password"
              type="password"
              placeholder="Masukkan password"
              required
            />
          </label>

          <button className="button" type="submit">
            Masuk
          </button>
        </form>

        <p className="tiny">
          Akun dibuat oleh administrator. Pendaftaran mandiri dinonaktifkan.
        </p>
      </section>
    </main>
  );
}

