import { useId, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUpRight, LoaderCircle, MessageCircle, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { sendEnquiry } from "@/lib/enquiries.functions";
import { AIRBNB_URL } from "@/lib/guest-guide";
import { useLang } from "@/lib/i18n";

const today = () => new Date().toISOString().slice(0, 10);

export function WhatsAppEnquiry() {
  const { tr } = useLang();
  const prefix = useId();
  const send = useServerFn(sendEnquiry);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ status: string; message: string } | null>(null);
  const [requestId, setRequestId] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const locked = busy || result?.status === "queued";
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (busy || result?.status === "queued" || result?.status === "unknown") return;
    const v = new FormData(event.currentTarget);

    const get = (k: string) => String(v.get(k) ?? "").trim();
    const email = get("email");
    const phone = get("phone");
    if (!email && !phone) {
      setResult({
        status: "invalid",
        message: tr(
          "Please provide either an email or a phone number.",
          "Veuillez indiquer un e-mail ou un numéro de téléphone.",
        ),
      });
      return;
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(email)) {
      setResult({
        status: "invalid",
        message: tr("Please enter a valid email address.", "Veuillez saisir une adresse e-mail valide."),
      });
      return;
    }
    if (phone && (!/^[+\d\s().-]*$/.test(phone) || (phone.match(/\d/g)?.length ?? 0) < 8)) {
      setResult({
        status: "invalid",
        message: tr(
          "Please enter a valid phone number (at least 8 digits).",
          "Veuillez saisir un numéro de téléphone valide (au moins 8 chiffres).",
        ),
      });
      return;
    }
    if (get("checkIn") && get("checkOut") && get("checkOut") <= get("checkIn")) {
      setResult({
        status: "invalid",
        message: tr("Check-out must be after check-in.", "Le départ doit être après l’arrivée."),
      });
      return;
    }

    setBusy(true);
    try {
      const guests = get("guests");
      const response = await send({
        data: {
          id: requestId,
          name: get("name"),
          email: get("email"),
          phone: get("phone"),
          checkIn: get("checkIn"),
          checkOut: get("checkOut"),
          guests: guests ? Number(guests) : undefined,
          message: get("message"),
          website: get("website"),
        },
      });
      setResult(response);
    } catch {
      setResult({
        status: "unknown",
        message: tr(
          "We could not confirm your enquiry was sent. Please contact the owner through Airbnb rather than resending.",
          "Nous n’avons pas pu confirmer l’envoi. Contactez le propriétaire via Airbnb plutôt que de renvoyer.",
        ),
      });
    } finally {
      setBusy(false);
    }
  }
  const field = (k: string) => `${prefix}-${k}`;
  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (busy) return;
        if (next) {
          setRequestId(crypto.randomUUID());
          setResult(null);
        }
        setOpen(next);
      }}
    >
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="border-primary-foreground/50 bg-primary-foreground/15 text-primary-foreground hover:bg-primary-foreground/25 hover:text-primary-foreground"
        >
          <MessageCircle />
          {tr("Book your stay", "Réservez votre séjour")}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90dvh] w-[calc(100%-2rem)] overflow-y-auto rounded-md">
        <DialogHeader>
          <DialogTitle>{tr("Enquire about Les Cyclamens", "Demande pour Les Cyclamens")}</DialogTitle>
          <DialogDescription>
            {tr(
              "Send your dates and contact details and the owner will get back to you.",
              "Indiquez vos dates et coordonnées, le propriétaire vous répondra.",
            )}
          </DialogDescription>
        </DialogHeader>
        <div className="flex items-start gap-3 rounded-md border-2 border-accent/60 bg-accent/15 p-3 text-sm">
          <Zap className="mt-0.5 size-4 shrink-0 text-accent" />
          <p>
            {tr("No need to wait — ", "Inutile d’attendre — ")}
            <span className="font-medium">
              {tr("you can book straight away on Airbnb", "vous pouvez réserver tout de suite sur Airbnb")}
            </span>
            {tr(" if your dates are free.", " si vos dates sont libres.")}{" "}
            <a
              href={AIRBNB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 font-medium text-primary underline"
            >
              {tr("Book on Airbnb", "Réserver sur Airbnb")}
              <ArrowUpRight className="size-3.5" />
            </a>
          </p>
        </div>
        <form onSubmit={submit} className="grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor={field("in")}>{tr("Check-in (optional)", "Arrivée (facultatif)")}</Label>
              <Input
                id={field("in")}
                name="checkIn"
                type="date"
                min={today()}
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                disabled={locked}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor={field("out")}>{tr("Check-out (optional)", "Départ (facultatif)")}</Label>
              <Input id={field("out")} name="checkOut" type="date" min={checkIn || today()} disabled={locked} />
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor={field("guests")}>{tr("Guests (optional)", "Voyageurs (facultatif)")}</Label>
            <Input id={field("guests")} name="guests" type="number" min={1} max={6} disabled={locked} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor={field("name")}>{tr("Name", "Nom")}</Label>
            <Input id={field("name")} name="name" autoComplete="name" required maxLength={80} disabled={locked} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor={field("email")}>{tr("Email", "E-mail")}</Label>
              <Input
                id={field("email")}
                name="email"
                type="email"
                autoComplete="email"
                placeholder="name@example.com"
                maxLength={160}
                disabled={locked}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor={field("phone")}>{tr("Phone", "Téléphone")}</Label>
              <Input
                id={field("phone")}
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+44 7900 123456"
                maxLength={30}
                disabled={locked}
              />
            </div>
          </div>
          <p className="-mt-2 text-xs text-muted-foreground">
            {tr(
              "Please provide at least one contact method so we can reply.",
              "Indiquez au moins un moyen de contact pour que nous puissions vous répondre.",
            )}
          </p>

          <p className="-mt-2 text-xs text-muted-foreground">
            {tr(
              "Submitting this form generates a WhatsApp message to the owner.",
              "L'envoi de ce formulaire génère un message WhatsApp destiné au propriétaire.",
            )}
          </p>

          <div className="grid gap-2">
            <Label htmlFor={field("message")}>{tr("Message", "Message")}</Label>
            <Textarea id={field("message")} name="message" required maxLength={1000} rows={3} disabled={locked} />
          </div>
          <div className="hidden" aria-hidden="true">
            <Label htmlFor={field("website")}>Website</Label>
            <Input id={field("website")} name="website" tabIndex={-1} autoComplete="off" />
          </div>
          {result && (
            <p
              role="status"
              className={result.status === "queued" ? "text-sm text-primary" : "text-sm text-destructive"}
            >
              {result.message}
            </p>
          )}
          <Button
            type="submit"
            className="band-lake text-primary-foreground"
            disabled={
              busy || result?.status === "queued" || result?.status === "unknown" || result?.status === "failed"
            }
          >
            {busy ? <LoaderCircle className="animate-spin motion-reduce:animate-none" /> : <MessageCircle />}
            {busy
              ? tr("Sending…", "Envoi…")
              : result?.status === "queued"
                ? tr("Enquiry sent", "Demande envoyée")
                : tr("Send enquiry", "Envoyer la demande")}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
