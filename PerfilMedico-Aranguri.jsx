import { useState } from "react";
import {
  Heart,
  Phone,
  MapPin,
  Clock,
  GraduationCap,
  Stethoscope,
  Instagram,
  Facebook,
  Mail,
  MessageCircle,
  Building2,
  BadgeCheck,
  ChevronDown,
  Activity,
  HeartPulse,
} from "lucide-react";

/*
  PERFIL PROFESIONAL DIGITAL — Dra. Omayra Fiorella Aranguri Rodríguez
  Cardióloga | Trujillo, Perú

  Plantilla reutilizada de la página de la Dra. Sagastegui.
  Todos los datos viven en el objeto DOCTOR de abajo.
*/

const PHOTO_BASE64 =
  "data:image/png;base64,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";

const DOCTOR = {
  nombres: "Omayra Fiorella",
  apellidos: "Aranguri Rodríguez",
  tratamiento: "Dra.",
  especialidad: "Cardiología",
  cmp: "53749",
  rne: "35712",
  photo: PHOTO_BASE64,
  whatsappContacto: "51944689367",
  whatsappContactoDisplay: "944 689 367",
  email: "magofi85@outlook.com",
  instagram: "https://www.instagram.com/dra.omayraaranguri/",
  facebook: "https://www.facebook.com/DraOmayraAranguri/",
  bio: [
    "La Dra. Omayra Fiorella Aranguri Rodríguez es médico cardióloga, egresada de la Universidad Privada Antenor Orrego (UPAO). Realizó su especialidad en Cardiología en el Hospital de Tumbes EsSalud.",
    "Desde 2019 se desempeña como cardióloga en el Hospital Belén de Trujillo, y también atiende en el Centro Peruano Americano II. Cuenta con experiencia en ecocardiografía transtorácica, Holter 24–48 horas, MAPA, prueba de esfuerzo, evaluación de riesgo quirúrgico, manejo de arritmias cardiacas e implante de marcapasos definitivo. Asimismo, ejerció como Tesorera del Consejo Directivo Macrorregión Norte durante el periodo 2023–2024.",
  ],
  formacion: [
    {
      titulo: "Estudios superiores en Medicina",
      institucion: "Universidad Privada Antenor Orrego (UPAO)",
    },
    {
      titulo: "Especialidad en Cardiología",
      institucion: "Hospital de Tumbes EsSalud",
    },
  ],
  servicios: [
    { nombre: "Ecocardiografía transtorácica", detalle: "Evaluación de la función y estructura cardíaca por imagen." },
    { nombre: "Holter 24–48 horas", detalle: "Monitoreo continuo del ritmo cardíaco." },
    { nombre: "MAPA", detalle: "Monitoreo ambulatorio de presión arterial." },
    { nombre: "Prueba de esfuerzo", detalle: "Evaluación de la respuesta cardíaca al ejercicio." },
    { nombre: "Riesgo quirúrgico", detalle: "Evaluación cardiológica previa a cirugía." },
    { nombre: "Manejo de arritmias cardiacas", detalle: "Diagnóstico y tratamiento de alteraciones del ritmo." },
    { nombre: "Implante de marcapasos definitivo", detalle: "Procedimiento para el control del ritmo cardíaco." },
  ],
  ubicaciones: [
    {
      nombre: "Hospital Belén de Trujillo (HBT)",
      tipo: "Consulta externa (institución pública)",
      direccion: "Jirón Bolívar Nº 350, Trujillo 13001",
      horario: "Lunes a sábado, 8:00 a.m. – 2:00 p.m.",
      citaNota: "Las citas se coordinan directamente en el hospital.",
      whatsapp: null,
    },
    {
      nombre: "Centro Peruano Americano II",
      tipo: "Consulta privada",
      direccion: "Los Corales N°211, Of. 403, Urb. Santa Inés (Parque Clínica Peruana Americana)",
      horario: "Martes, jueves, viernes y sábado por las tardes",
      whatsapp: "51944689367",
      whatsappDisplay: "944 689 367",
    },
  ],
};

export default function PerfilMedico() {
  const [citaAbierta, setCitaAbierta] = useState(false);

  const linkWhatsapp = (numero, mensaje) =>
    `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;

  return (
    <div className="min-h-screen w-full bg-[#FAF8F6] text-[#2A211D] font-body relative overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500&display=swap');

        .font-display { font-family: 'Playfair Display', serif; }
        .font-body { font-family: 'Inter', sans-serif; }
        .font-mono-id { font-family: 'IBM Plex Mono', monospace; }

        @keyframes ekg-draw {
          from { stroke-dashoffset: 1200; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes heart-beat {
          0%, 100% { transform: scale(1); }
          15% { transform: scale(1.18); }
          30% { transform: scale(1); }
          45% { transform: scale(1.1); }
          60% { transform: scale(1); }
        }

        .ekg-line {
          stroke-dasharray: 1200;
          stroke-dashoffset: 1200;
          animation: ekg-draw 2.4s ease-out forwards;
        }
        .heart-icon-beat {
          animation: heart-beat 2.2s ease-in-out infinite;
          transform-origin: center;
        }
        @media (prefers-reduced-motion: reduce) {
          .ekg-line, .heart-icon-beat { animation: none !important; }
        }
      `}</style>

      {/* ─── BARRA DE ACCIONES RÁPIDAS (sticky) ─── */}
      <div className="sticky top-0 z-30 bg-[#7A2618]/95 backdrop-blur-sm border-b border-[#B8935A]/30">
        <div className="max-w-4xl mx-auto flex items-stretch">
          <a
            href={linkWhatsapp(
              DOCTOR.whatsappContacto,
              `Hola Dra. ${DOCTOR.nombres} ${DOCTOR.apellidos}, quisiera hacerle una consulta.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 py-3 text-sm sm:text-base font-semibold text-[#FAF8F6] hover:bg-white/10 transition-colors"
          >
            <MessageCircle size={18} strokeWidth={2} />
            Contactar
          </a>
          <div className="w-px bg-[#B8935A]/30" />
          <div className="flex-1 relative">
            <button
              onClick={() => setCitaAbierta((v) => !v)}
              className="w-full h-full flex items-center justify-center gap-2 py-3 text-sm sm:text-base font-semibold text-[#FAF8F6] hover:bg-white/10 transition-colors"
              aria-expanded={citaAbierta}
            >
              Agendar cita
              <ChevronDown
                size={16}
                strokeWidth={2.5}
                className={`transition-transform ${citaAbierta ? "rotate-180" : ""}`}
              />
            </button>
            {citaAbierta && (
              <div className="absolute right-0 left-0 sm:left-auto sm:w-72 mt-0 bg-[#FAF8F6] text-[#2A211D] shadow-xl border border-[#7A2618]/10 rounded-b-lg overflow-hidden">
                <div className="px-4 py-3 border-b border-[#7A2618]/10">
                  <p className="text-xs uppercase tracking-wide text-[#9C3A24] font-semibold mb-1">
                    Hospital Belén de Trujillo
                  </p>
                  <p className="text-sm text-[#2A211D]/80">
                    Coordinar cita directamente en el hospital, consulta
                    externa de lunes a sábado, 8:00 a.m. – 2:00 p.m.
                  </p>
                </div>
                <a
                  href={linkWhatsapp(
                    DOCTOR.ubicaciones[1].whatsapp,
                    `Hola, quisiera agendar una cita con la Dra. ${DOCTOR.nombres} ${DOCTOR.apellidos} en el Centro Peruano Americano II.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 px-4 py-3 hover:bg-[#7A2618]/5 transition-colors"
                >
                  <span className="text-sm">
                    <span className="block text-xs uppercase tracking-wide text-[#9C3A24] font-semibold">
                      Centro Peruano Americano II
                    </span>
                    WhatsApp {DOCTOR.ubicaciones[1].whatsappDisplay}
                  </span>
                  <MessageCircle size={16} className="text-[#9C3A24]" />
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ─── HERO ─── */}
      <header className="relative pt-12 pb-16 px-6">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center sm:items-end gap-8">
          <div className="relative shrink-0">
            <div className="absolute -inset-2 rounded-2xl border border-[#B8935A]/50" />
            <img
              src={DOCTOR.photo}
              alt={`${DOCTOR.tratamiento} ${DOCTOR.nombres} ${DOCTOR.apellidos}`}
              className="relative w-36 h-48 sm:w-44 sm:h-60 object-cover rounded-2xl shadow-lg"
            />
            <div className="absolute -bottom-3 -right-3 bg-[#7A2618] text-[#FAF8F6] rounded-full p-2 shadow-md">
              <HeartPulse size={20} className="heart-icon-beat" />
            </div>
          </div>

          <div className="text-center sm:text-left">
            <p className="uppercase tracking-[0.2em] text-xs sm:text-sm text-[#9C3A24] font-semibold mb-2">
              Perfil profesional digital
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold leading-tight text-[#2A211D]">
              {DOCTOR.tratamiento} {DOCTOR.nombres}
              <br className="hidden sm:block" /> {DOCTOR.apellidos}
            </h1>
            <p className="mt-2 text-lg sm:text-xl text-[#7A2618] font-medium flex items-center justify-center sm:justify-start gap-2">
              <Stethoscope size={20} />
              Médico Cardióloga
            </p>

            <div className="mt-4 flex flex-wrap justify-center sm:justify-start gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono-id text-xs bg-[#7A2618]/5 border border-[#7A2618]/15 text-[#7A2618] px-3 py-1.5 rounded-full">
                <BadgeCheck size={14} /> CMP {DOCTOR.cmp}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono-id text-xs bg-[#7A2618]/5 border border-[#7A2618]/15 text-[#7A2618] px-3 py-1.5 rounded-full">
                <BadgeCheck size={14} /> RNE {DOCTOR.rne}
              </span>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto mt-10">
          <svg viewBox="0 0 800 60" className="w-full h-10 sm:h-12" preserveAspectRatio="none">
            <path
              d="M0,30 L160,30 L180,10 L200,50 L220,30 L260,30 L275,20 L290,30 L800,30"
              fill="none"
              stroke="#9C3A24"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="ekg-line"
            />
          </svg>
        </div>
      </header>

      {/* ─── SOBRE LA DOCTORA ─── */}
      <section className="px-6 py-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#7A2618] mb-5">
            Sobre la doctora
          </h2>
          <div className="space-y-4 text-[#2A211D]/85 leading-relaxed text-[15px] sm:text-base max-w-2xl">
            {DOCTOR.bio.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ─── FORMACIÓN ACADÉMICA ─── */}
      <section className="px-6 py-10 bg-[#7A2618]/[0.03]">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#7A2618] mb-8 flex items-center gap-2">
            <GraduationCap size={26} />
            Formación académica
          </h2>
          <div className="relative pl-6 sm:pl-8">
            <div className="absolute left-[7px] sm:left-[9px] top-2 bottom-2 w-px bg-[#7A2618]/20" />
            {DOCTOR.formacion.map((item, i) => (
              <div key={i} className="relative pb-8 last:pb-0">
                <div className="absolute -left-6 sm:-left-8 top-1 w-3.5 h-3.5 rounded-full bg-[#9C3A24] ring-4 ring-[#FAF8F6]" />
                <p className="font-semibold text-[#2A211D] text-lg">
                  {item.titulo}
                </p>
                <p className="text-[#2A211D]/70 text-sm">{item.institucion}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ─── EXPERIENCIA Y SERVICIOS ─── */}
      <section className="px-6 py-10">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#7A2618] mb-8 flex items-center gap-2">
            <Activity size={26} />
            Experiencia y servicios
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {DOCTOR.servicios.map((s, i) => (
              <div
                key={i}
                className="border border-[#7A2618]/15 rounded-xl p-5 bg-white/60 hover:border-[#9C3A24]/40 transition-colors"
              >
                <Heart size={20} className="text-[#9C3A24] mb-3" />
                <p className="font-semibold text-[#2A211D] mb-1">{s.nombre}</p>
                <p className="text-sm text-[#2A211D]/70 leading-snug">{s.detalle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ─── UBICACIÓN Y HORARIOS ─── */}
      <section className="px-6 py-10 bg-[#7A2618]/[0.03]">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#7A2618] mb-8 flex items-center gap-2">
            <MapPin size={26} />
            Ubicación y horarios
          </h2>
          <div className="grid sm:grid-cols-2 gap-5">
            {DOCTOR.ubicaciones.map((u, i) => (
              <div key={i} className="bg-white rounded-xl p-6 border border-[#7A2618]/10 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <Building2 size={18} className="text-[#9C3A24]" />
                  <p className="font-semibold text-[#2A211D]">{u.nombre}</p>
                </div>
                <p className="text-xs uppercase tracking-wide text-[#9C3A24]/80 font-semibold mb-3">
                  {u.tipo}
                </p>
                <p className="flex items-start gap-2 text-sm text-[#2A211D]/80 mb-2">
                  <MapPin size={15} className="mt-0.5 shrink-0" /> {u.direccion}
                </p>
                <p className="flex items-center gap-2 text-sm text-[#2A211D]/80 mb-2">
                  <Clock size={15} /> {u.horario}
                </p>
                {u.citaNota && (
                  <p className="text-sm text-[#2A211D]/60 italic">{u.citaNota}</p>
                )}
                {u.whatsapp && (
                  <a
                    href={linkWhatsapp(
                      u.whatsapp,
                      `Hola, quisiera agendar una cita con la Dra. ${DOCTOR.nombres} ${DOCTOR.apellidos}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#7A2618] hover:underline"
                  >
                    <MessageCircle size={15} /> WhatsApp {u.whatsappDisplay}
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ─── CONTACTO Y REDES ─── */}
      <section className="px-6 py-12">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#7A2618] mb-6">
            Contacto y redes
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={linkWhatsapp(
                DOCTOR.whatsappContacto,
                `Hola Dra. ${DOCTOR.nombres} ${DOCTOR.apellidos}, quisiera hacerle una consulta.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#7A2618] text-[#FAF8F6] px-6 py-3 rounded-full font-semibold hover:bg-[#9C3A24] transition-colors"
            >
              <MessageCircle size={18} /> WhatsApp
            </a>
            <a
              href={`mailto:${DOCTOR.email}`}
              className="inline-flex items-center gap-2 border border-[#7A2618]/30 text-[#7A2618] px-6 py-3 rounded-full font-semibold hover:bg-[#7A2618]/5 transition-colors"
            >
              <Mail size={18} /> Correo
            </a>
            <a
              href={DOCTOR.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#7A2618]/30 text-[#7A2618] px-6 py-3 rounded-full font-semibold hover:bg-[#7A2618]/5 transition-colors"
            >
              <Instagram size={18} /> Instagram
            </a>
            <a
              href={DOCTOR.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#7A2618]/30 text-[#7A2618] px-6 py-3 rounded-full font-semibold hover:bg-[#7A2618]/5 transition-colors"
            >
              <Facebook size={18} /> Facebook
            </a>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="px-6 py-8 border-t border-[#7A2618]/10">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#2A211D]/60">
          <p>
            {DOCTOR.tratamiento} {DOCTOR.nombres} {DOCTOR.apellidos} · CMP {DOCTOR.cmp} · RNE {DOCTOR.rne}
          </p>
          <p className="font-mono-id">Perfil profesional digital</p>
        </div>
      </footer>
    </div>
  );
}

function SectionDivider() {
  return (
    <div className="max-w-4xl mx-auto px-6">
      <svg viewBox="0 0 800 24" className="w-full h-4" preserveAspectRatio="none">
        <path
          d="M0,12 L340,12 L352,4 L364,20 L376,12 L800,12"
          fill="none"
          stroke="#7A2618"
          strokeOpacity="0.25"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
