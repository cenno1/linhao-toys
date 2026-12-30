"use client";

import TrackedLink from "@/components/TrackedLink";

const messages = {
  en: {
    sending: "Sending…", retry: "Try again", sent: "Request sent",
    success: "Thank you. Your request has been sent. Our sales team will reply to your email.",
    error: "We could not confirm your request was sent. Your details are still here. Try again, or use the email option below.",
    fallback: "Open email with this request",
    privacy: "Submit directly on this page. We use your email to reply to this request.",
  },
  es: {
    sending: "Enviando…", retry: "Volver a intentar", sent: "Solicitud enviada",
    success: "Gracias. Hemos enviado su solicitud. Nuestro equipo comercial le responderá por correo electrónico.",
    error: "No se pudo confirmar el envío. Sus datos siguen en el formulario. Inténtelo de nuevo o envíe la solicitud por correo electrónico.",
    fallback: "Abrir la solicitud en su aplicación de correo",
    privacy: "Usaremos su correo electrónico para responder a esta solicitud.",
  },
  de: {
    sending: "Wird gesendet…", retry: "Erneut versuchen", sent: "Anfrage gesendet",
    success: "Vielen Dank. Ihre Anfrage wurde gesendet. Unser Vertriebsteam antwortet Ihnen per E-Mail.",
    error: "Der Versand konnte nicht bestätigt werden. Ihre Angaben sind noch im Formular. Versuchen Sie es erneut oder senden Sie die Anfrage per E-Mail.",
    fallback: "Anfrage im E-Mail-Programm öffnen",
    privacy: "Wir verwenden Ihre E-Mail-Adresse, um diese Anfrage zu beantworten.",
  },
};

type Props = {
  locale?: keyof typeof messages;
  status: "idle" | "sending" | "success" | "error";
  fallbackHref: string;
  location: string;
  label?: string;
};

export default function InquiryActions({ status, fallbackHref, location, label = "Send inquiry", locale = "en" }: Props) {
  const copy = messages[locale];
  return (
    <div className="sm:col-span-2">
      <button type="submit" disabled={status === "sending" || status === "success"} className="btn btn-primary disabled:cursor-wait disabled:opacity-60">
        {status === "sending" ? copy.sending : status === "error" ? copy.retry : status === "success" ? copy.sent : label}
      </button>
      <div aria-live="polite">
        {status === "success" ? (
          <p role="status" className="mt-3 text-sm font-bold leading-6 text-emerald-700">{copy.success}</p>
        ) : status === "error" ? (
          <div role="alert" className="mt-3 text-sm leading-6 text-amber-800">
            <p>{copy.error}</p>
            <TrackedLink href={fallbackHref} method="email" location={location + "_fallback"} className="mt-2 inline-block font-bold underline">{copy.fallback}</TrackedLink>
          </div>
        ) : (
          <p className="mt-3 text-xs leading-6 text-slate-500">{copy.privacy}</p>
        )}
      </div>
    </div>
  );
}
