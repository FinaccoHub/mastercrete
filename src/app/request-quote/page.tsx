"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { products } from "@/data/products";

const quoteSchema = z.object({
  name: z.string().min(2),
  organization: z.string().optional(),
  email: z.string().email(),
  telephone: z.string().min(7),
  contactMethod: z.string().min(1),
  productCategory: z.string().min(1),
  product: z.string().optional(),
  dimensions: z.string().optional(),
  quantity: z.string().optional(),
  unit: z.string().optional(),
  projectName: z.string().optional(),
  location: z.string().min(2),
  application: z.string().optional(),
  timeframe: z.string().optional(),
  requirements: z.string().optional(),
  message: z.string().optional(),
  consent: z.literal(true, { error: "Consent is required" }),
});

type QuoteValues = z.infer<typeof quoteSchema>;

export default function RequestQuotePage() {
  const [prepared, setPrepared] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const { register, handleSubmit, setValue, formState: { errors } } = useForm<QuoteValues>({ resolver: zodResolver(quoteSchema) });
  const input = "w-full border border-slate-300 px-4 py-3";

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const product = params.get("product");
    const dimensions = params.get("dimensions");
    if (product) setValue("product", product);
    if (dimensions) setValue("dimensions", dimensions);
  }, [setValue]);

  return (
    <>
      <section className="bg-[#102D49] px-5 py-20 text-white"><div className="mx-auto max-w-7xl"><p className="text-sm font-bold uppercase tracking-[0.22em] text-slate-300">Business enquiry</p><h1 className="mt-4 text-5xl font-bold">Request a Quote</h1><p className="mt-5 max-w-3xl text-lg text-slate-200">Tell us about your concrete product requirements and our team can follow up regarding availability and pricing.</p></div></section>
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_280px]">
          <form className="grid gap-8" onSubmit={handleSubmit(async (values) => {
            setSubmitting(true);
            setPrepared(false);
            setSubmitError("");
            const productName = products.find((product) => product.slug === values.product)?.name ?? values.product ?? "Not specified";
            const productDetails = products.find((product) => product.slug === values.product)?.dimensions ?? values.dimensions ?? "Not specified";
            const quantity = `${values.quantity || "Not provided"} ${values.unit || ""}`.trim();
            const tableRows = [
              ["Name", values.name],
              ["Email", values.email],
              ["Telephone", values.telephone],
              ["Organization", values.organization || "Not provided"],
              ["Contact method", values.contactMethod],
              ["Product category", values.productCategory],
              ["Specific product", productName],
              ["Dimensions", productDetails],
              ["Quantity", quantity],
              ["Project name", values.projectName || "Not provided"],
              ["Project location", values.location],
              ["Intended application", values.application || "Not provided"],
              ["Required timeframe", values.timeframe || "Not provided"],
              ["Additional requirements", values.requirements || "None"],
              ["Message", values.message || "No additional message."],
            ];
            const escapeHtml = (value: string) =>
              value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
            const tableMessage = [
              "<table border=\"1\" cellpadding=\"8\" cellspacing=\"0\" style=\"border-collapse:collapse;width:100%;font-family:Arial,sans-serif\">",
              "<thead><tr><th align=\"left\" style=\"background:#102D49;color:#fff\">Field</th><th align=\"left\" style=\"background:#102D49;color:#fff\">Details</th></tr></thead>",
              "<tbody>",
              ...tableRows.map(([field, detail]) =>
                `<tr><td style=\"width:35%;font-weight:bold\">${escapeHtml(field)}</td><td>${escapeHtml(detail)}</td></tr>`,
              ),
              "</tbody></table>",
            ].join("");
            try {
              const controller = new AbortController();
              const timeoutId = window.setTimeout(() => controller.abort(), 20_000);
              const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                  "Accept": "application/json",
                  "Content-Type": "application/json",
                },
                signal: controller.signal,
                body: JSON.stringify({
                  access_key: "9178579a-ea3e-4044-be10-828943bbbd12",
                  subject: `Mastercrete Quote Request — ${values.productCategory} — ${values.name}`,
                  from_name: "Mastercrete Website",
                  name: values.name,
                  email: values.email,
                  replyto: values.email,
                  message: tableMessage,
                  template: "table",
                }),
              });
              window.clearTimeout(timeoutId);

              if (!response.ok) {
                throw new Error(`Email service returned ${response.status}`);
              }

              const result = await response.json();
              if (result.success !== true) {
                throw new Error(result.message || "Web3Forms could not accept the request.");
              }
              setPrepared(true);
            } catch (error) {
              setPrepared(false);
              if (error instanceof DOMException && error.name === "AbortError") {
                setSubmitError("The email service did not respond within 20 seconds. Please check your connection and try again.");
              } else {
                setSubmitError(error instanceof Error ? error.message : "The quote request could not be sent.");
              }
            } finally {
              setSubmitting(false);
            }
          })} noValidate>
            {prepared && (
              <div className="border border-[#102D49] p-4 text-sm">
                <p>Your quote request was submitted successfully.</p>
              </div>
            )}
            {submitError && (
              <div className="border border-red-700 p-4 text-sm text-red-700" role="alert">
                The quote request could not be sent. {submitError}
              </div>
            )}
            <fieldset className="grid gap-5"><legend className="mb-5 text-2xl font-bold text-[#102D49]">Customer information</legend><div className="grid gap-5 md:grid-cols-2"><label>Full name *<input className={input} {...register("name")}/>{errors.name && <small className="text-red-700">Enter your full name</small>}</label><label>Company / organization<input className={input} {...register("organization")}/></label><label>Email address *<input className={input} type="email" {...register("email")}/>{errors.email && <small className="text-red-700">Enter a valid email</small>}</label><label>Telephone number *<input className={input} type="tel" {...register("telephone")}/>{errors.telephone && <small className="text-red-700">Enter a telephone number</small>}</label><label>Preferred contact method *<select className={input} {...register("contactMethod")}><option value="">Select</option><option>Telephone</option><option>WhatsApp</option><option>Email</option></select></label></div></fieldset>
            <fieldset className="grid gap-5"><legend className="mb-5 text-2xl font-bold text-[#102D49]">Product information</legend><div className="grid gap-5 md:grid-cols-2"><label>Product category *<select className={input} {...register("productCategory")}><option value="">Select category</option><option>Concrete hollow blocks</option><option>Concrete solid blocks</option><option>Interlocking pavers</option><option>Road kerbs</option></select></label><label>Specific product<select className={input} {...register("product")}><option value="">Select product</option>{products.map((p)=><option key={p.slug} value={p.slug}>{p.name} — {p.dimensions}</option>)}</select></label><label>Product dimensions<input className={input} {...register("dimensions")}/></label><label>Estimated quantity<input className={input} {...register("quantity")}/></label><label>Unit of measurement<input className={input} {...register("unit")}/></label></div></fieldset>
            <fieldset className="grid gap-5"><legend className="mb-5 text-2xl font-bold text-[#102D49]">Project information</legend><div className="grid gap-5 md:grid-cols-2"><label>Project name (optional)<input className={input} {...register("projectName")}/></label><label>Project location *<input className={input} {...register("location")}/>{errors.location && <small className="text-red-700">Enter a project location</small>}</label><label>Intended application<input className={input} {...register("application")}/></label><label>Required timeframe<input className={input} {...register("timeframe")}/></label></div><label>Additional requirements<textarea className={input} rows={4} {...register("requirements")}/></label><label>Message<textarea className={input} rows={5} {...register("message")}/></label><label className="flex gap-3 font-normal"><input type="checkbox" {...register("consent")}/>I consent to being contacted regarding this enquiry.</label>{errors.consent && <small className="text-red-700">{errors.consent.message}</small>}</fieldset>
            <button type="submit" disabled={submitting} className="w-fit bg-[#102D49] px-7 py-4 font-bold text-white disabled:cursor-not-allowed disabled:opacity-60">
              {submitting ? "Submitting..." : "Submit Quote Request"}
            </button>
          </form>
          <aside className="h-fit bg-[#E9EDF0] p-7"><h2 className="text-xl font-bold text-[#102D49]">What happens next?</h2><ol className="mt-5 grid gap-5 text-sm leading-6 text-[#66696C]"><li><strong className="text-[#102D49]">1.</strong> The customer submits requirements.</li><li><strong className="text-[#102D49]">2.</strong> The company reviews product needs.</li><li><strong className="text-[#102D49]">3.</strong> Availability and relevant details are confirmed.</li><li><strong className="text-[#102D49]">4.</strong> A quotation follows through the agreed process.</li></ol></aside>
        </div>
      </section>
    </>
  );
}
