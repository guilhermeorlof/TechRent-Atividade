import Link from "next/link";
import { Layers3Icon, ShieldCheckIcon, UsersIcon } from "lucide-react";
import RegisterForm from "@/components/auth/register-form";
import { Logo } from "@/components/logo";

const features = [
  {
    icon: UsersIcon,
    title: "Perfis distintos",
    description: "Cada usuário entra direto no painel que faz sentido para o seu papel.",
  },
  {
    icon: Layers3Icon,
    title: "Fluxo integrado",
    description: "Cadastro, chamados, fila e manutenção usando a mesma base de dados.",
  },
  {
    icon: ShieldCheckIcon,
    title: "Acesso controlado",
    description: "Rotas protegidas por papel e token desde o primeiro login.",
  },
];

export default function RegisterPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#07090e] font-sans">

      {/* Blueprint grid */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,210,170,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(0,210,170,0.035) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Ambient glows */}
      <div
        aria-hidden
        className="pointer-events-none fixed -right-28 -top-40 h-[520px] w-[520px] rounded-full blur-[80px]"
        style={{ background: "radial-gradient(circle, rgba(0,210,170,0.09) 0%, transparent 70%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none fixed -bottom-36 -left-24 h-[440px] w-[440px] rounded-full blur-[80px]"
        style={{ background: "radial-gradient(circle, rgba(249,115,22,0.08) 0%, transparent 70%)" }}
      />

      {/* Layout */}
      <div className="relative z-10 mx-auto grid min-h-screen max-w-[1280px] items-center gap-12 px-6 py-12 lg:grid-cols-[minmax(0,1fr)_460px] lg:px-8">

        {/* ── Left: hero ── */}
        <section className="max-w-2xl">

          {/* Status bar */}
          <div className="mb-6 flex items-center gap-4">
            {[["CADASTRO ABERTO", true], ["/ TECHRENT v2.1", false]].map(([label, dot]) => (
              <span
                key={label}
                className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-slate-600"
              >
                {dot && (
                  <span className="inline-block h-[5px] w-[5px] animate-pulse rounded-full bg-[#00d2aa] shadow-[0_0_8px_#00d2aa]" />
                )}
                {label}
              </span>
            ))}
          </div>

          {/* Badge */}
          <div className="inline-flex items-center gap-2.5 rounded-[3px] border border-[rgba(0,210,170,0.22)] bg-[rgba(0,210,170,0.05)] px-3.5 py-1.5">
            <Logo className="h-4 w-auto opacity-80" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#00d2aa]">
              Base pronta para escalar
            </span>
          </div>

          {/* Title */}
          <h1
            className="mt-6 text-[clamp(36px,5vw,62px)] font-extrabold leading-[1.0] tracking-[-0.02em] text-[#f0f4f8]"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            Cadastre perfis<br />
            e organize o<br />
            atendimento<br />
            <span className="text-[#00d2aa]">desde a entrada.</span>
          </h1>

          <p className="mt-5 max-w-[480px] text-[15px] font-light leading-7 text-slate-500">
            O sistema já separa quem abre chamados, quem executa manutenções e quem administra a operação inteira.
          </p>

          {/* Feature cards */}
          <div className="mt-9 grid gap-3 md:grid-cols-3">
            {features.map((item) => (
              <article
                key={item.title}
                className="group border border-white/[0.05] border-t-2 border-t-[rgba(0,210,170,0.32)] bg-[#0d1117] p-5 transition-colors hover:border-t-[#00d2aa]"
                style={{ clipPath: "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 0 100%)" }}
              >
                <div className="flex h-10 w-10 items-center justify-center border border-[rgba(0,210,170,0.18)] bg-[rgba(0,210,170,0.07)]">
                  <item.icon className="h-[18px] w-[18px] stroke-[#00d2aa] stroke-[1.8]" />
                </div>
                <h2
                  className="mt-3.5 text-[13px] font-bold text-slate-200"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  {item.title}
                </h2>
                <p className="mt-1.5 text-[12px] leading-relaxed text-slate-600">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ── Right: form card ── */}
        <div>
          <div
            className="relative border border-white/[0.07] bg-[#0d1117] px-8 py-9 before:absolute before:inset-x-0 before:top-0 before:h-[2px] before:bg-gradient-to-r before:from-[#00d2aa] before:to-transparent"
            style={{ clipPath: "polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)" }}
          >
            {/* Clipped corner fill */}
            <div
              aria-hidden
              className="absolute right-0 top-0 h-4 w-4 bg-[#07090e]"
              style={{ clipPath: "polygon(0 0, 100% 100%, 100% 0)" }}
            />

            <p
              className="text-[22px] font-extrabold tracking-tight text-slate-100"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Criar conta
            </p>
            <p className="mt-1.5 flex items-center gap-2 text-[12px] font-light text-slate-600">
              <span className="inline-block h-[2px] w-7 bg-[#00d2aa]" />
              Preencha os dados para se cadastrar
            </p>

            <div className="my-6 h-px bg-white/[0.05]" />

            <RegisterForm />
          </div>

          <p className="mt-4 text-center font-mono text-[12px] uppercase tracking-[0.14em] text-slate-700">
            Já tem conta?{" "}
            <Link
              href="/login"
              className="text-[#00d2aa] transition-opacity hover:opacity-75"
            >
              Entrar →
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
}