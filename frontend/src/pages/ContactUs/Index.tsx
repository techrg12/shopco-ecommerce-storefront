import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import Breadcrumbs from "../../common/Breadcrumbs";
import Container from "../../common/Container";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import ControlledInput from "../../common/ControlledInput";
import { contactSchema } from "../../schemas/CheckoutSchema";
import type { ContactFormValues } from "../../types/Form";

const contactCards = [
  { icon: Mail, title: "Email us", text: "hello@shop.co" },
  { icon: Phone, title: "Call us", text: "+1 (555) 010-2030" },
  { icon: MapPin, title: "Visit us", text: "123 Commerce Way, New York" },
  { icon: Clock, title: "Opening hours", text: "Mon – Fri, 9am – 6pm" },
];

const ContactUs = () => {
  const { control, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactFormValues>({
    mode: "onTouched",
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  // There is no contact endpoint on the server yet, so the message is only acknowledged here.
  const onSubmit = (values: ContactFormValues) => {
    toast.success(`Thanks, ${values.name.split(" ")[0]}!`, { description: "We'll reply within one business day." });
    reset();
  };

  return (
    <Container className="pt-8">
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Contact Us" }]} />

      <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <p className="eyebrow mb-3">Get in touch</p>
          <h1 className="display-title text-4xl md:text-6xl">We'd love to hear from you</h1>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted">
            Questions about an order, sizing, or a collaboration? Send us a message and our team will get back to you within one business day.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {contactCards.map(({ icon: Icon, title, text }) => (
              <div key={title} className="card p-5">
                <span className="mb-4 flex size-11 items-center justify-center rounded-2xl bg-mist">
                  <Icon className="size-5" />
                </span>
                <p className="font-semibold">{title}</p>
                <p className="mt-1 text-sm text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>

        <form className="card h-fit p-6 md:p-8" onSubmit={handleSubmit(onSubmit)} noValidate>
          <h2 className="font-display text-2xl font-bold">Send a message</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <ControlledInput name="name" control={control} errors={errors} label="Full name" placeholder="Jane Doe" type="text" />
            <ControlledInput name="email" control={control} errors={errors} label="Email" placeholder="you@example.com" type="email" />
            <div className="sm:col-span-2">
              <ControlledInput name="subject" control={control} errors={errors} label="Subject" placeholder="How can we help?" type="text" />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="message" className="field-label">Message</label>
              <Controller
                name="message"
                control={control}
                render={({ field }) => (
                  <textarea
                    {...field}
                    id="message"
                    rows={5}
                    placeholder="Tell us a little more…"
                    aria-invalid={errors.message ? true : undefined}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    className={`field h-auto resize-none py-3 ${errors.message ? "field-error" : ""}`}
                  />
                )}
              />
              {errors.message && <p id="message-error" className="mt-1.5 px-1 text-[13px] text-accent">{errors.message.message}</p>}
            </div>
          </div>
          <button type="submit" disabled={isSubmitting} className="btn btn-primary btn-lg mt-6 w-full">
            <Send className="size-4" />
            Send message
          </button>
        </form>
      </div>
    </Container>
  );
};

export default ContactUs;
