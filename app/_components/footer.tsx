import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[#07080b] px-6 py-14 text-stone-200 sm:px-8"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-amber-300">
            Royal Novera Studio
          </p>
          <h3 className="mt-4 text-3xl font-semibold leading-tight text-amber-50">
            Ready to Elevate Your Home Design?
          </h3>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-stone-400">
            We are currently focused on showcasing premium interior and exterior
            concepts for residential homes.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-300">
            Design Scope
          </p>
          <ul className="mt-4 space-y-2 text-sm text-stone-400">
            <li>Interior Concepts</li>
            <li>Exterior Facade Studies</li>
            <li>Furniture and Material Direction</li>
            <li>Lighting Mood Planning</li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-300">
            Get In Touch
          </p>
          <ul className="mt-4 space-y-2 text-sm text-stone-400">
            <li>royalnovera@gmail.com</li>
            <li>9847929369,9821357241</li>
            <li>Kathmandu, Nepal</li>
          </ul>
        </div>

      </div>

      <div className="mx-auto mt-12 flex w-full max-w-6xl items-center justify-center gap-4 border-t border-amber-100/10 pt-6">
        <a
          href="https://tiktok.com/@your-handle"
          target="_blank"
          rel="noreferrer"
          aria-label="TikTok"
          className="grid h-11 w-11 place-items-center rounded-full border border-amber-200/20 bg-[#0f1218] text-stone-300 transition hover:border-amber-300 hover:text-amber-200"
        >
          <FaTiktok className="text-lg" />
        </a>
        <a
          href="https://instagram.com/your-handle"
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
          className="grid h-11 w-11 place-items-center rounded-full border border-amber-200/20 bg-[#0f1218] text-stone-300 transition hover:border-amber-300 hover:text-amber-200"
        >
          <FaInstagram className="text-lg" />
        </a>
        <a
          href="https://facebook.com/your-page"
          target="_blank"
          rel="noreferrer"
          aria-label="Facebook"
          className="grid h-11 w-11 place-items-center rounded-full border border-amber-200/20 bg-[#0f1218] text-stone-300 transition hover:border-amber-300 hover:text-amber-200"
        >
          <FaFacebookF className="text-lg" />
        </a>
      </div>

      <div className="mx-auto mt-6 w-full max-w-6xl text-center text-xs uppercase tracking-[0.2em] text-stone-500">
        Copyright {new Date().getFullYear()} Royal Novera. All rights reserved.
      </div>
    </footer>
  );
}
