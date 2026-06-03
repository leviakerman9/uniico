import { Phone, Mail, MapPin, Clock, MessageSquare } from "lucide-react";
import InquiryForm from "@/components/contact/InquiryForm";

export const metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Uniico Glass India Pvt Ltd. Request a quote, schedule a factory visit, or call our technical team in Gwalior, MP.",
};

const contactChannels = [
  {
    icon: Phone,
    label: "Sales Enquiry",
    value: "+91 98765 43210",
    sub: "Mon–Sat, 9am–6pm IST",
    href: "tel:+919876543210",
    color: "text-blue-500",
  },
  {
    icon: Phone,
    label: "Landline",
    value: "0751 234 5678",
    sub: "Mon–Sat, 9am–6pm IST",
    href: "tel:07512345678",
    color: "text-blue-500",
  },
  {
    icon: MessageSquare,
    label: "WhatsApp",
    value: "+91 74005 30209",
    sub: "Quick response — 7 days",
    href: "https://wa.me/917400530209?text=Hello%2C%20I%20have%20a%20glass%20enquiry.",
    color: "text-green-500",
  },
  {
    icon: Mail,
    label: "General Enquiries",
    value: "uniicoglassindia@gmail.com",
    sub: "Response within 24 hours",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=uniicoglassindia@gmail.com",
    color: "text-blue-500",
  },
  {
    icon: Mail,
    label: "Sales & Quotation",
    value: "sales@uniicoglass.com",
    sub: "Quote within 4 hours",
    href: "mailto:sales@uniicoglass.com",
    color: "text-blue-500",
  },
];

const departments = [
  { name: "Sales / Quotation", contact: "sales@uniicoglass.com", phone: "+91 98765 43210" },
  { name: "Technical Support", contact: "tech@uniicoglass.com", phone: "+91 87654 32109" },
  { name: "Logistics / Delivery", contact: "logistics@uniicoglass.com", phone: "+91 76543 21098" },
  { name: "Accounts / Billing", contact: "accounts@uniicoglass.com", phone: "0751 234 5679" },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#07192f] pt-36 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="h-px w-8 bg-blue-400/60" />
            <span className="text-blue-400 text-xs font-semibold tracking-widest uppercase">
              Contact Us
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white tracking-tight leading-tight mb-6 max-w-2xl">
            Let&apos;s Talk About
            <span className="block text-blue-400">Your Project</span>
          </h1>
          <p className="text-blue-100/50 text-xl leading-relaxed max-w-xl">
            Our technical sales team is ready to quote, specify, and support your
            glass project. Reach us via call, WhatsApp, or the form below.
          </p>
        </div>
      </section>

      {/* Main contact section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
            {/* Contact info — left */}
            <div className="lg:col-span-2 space-y-8">
              {/* Address */}
              <div>
                <h2 className="text-lg font-bold text-[#0f2644] mb-5 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-blue-600" />
                  Office & Factory
                </h2>
                <div className="text-slate-500 text-sm leading-relaxed bg-slate-50 border border-slate-100 rounded-sm p-5">
                  <p className="font-semibold text-[#0f2644] mb-1">
                    Uniico Glass India Pvt Ltd
                  </p>
                  119 / A, MPIDC, Malanpur, Gwalior
                  <br />
                  Madhya Pradesh, India
                  <br />
                   pincode:477117
                  <br />
                  <a
                    href="https://maps.app.goo.gl/RqjRRkAPMHZ4dZFJ8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline text-xs font-medium"
                  >
                    Get Directions →
                  </a>
                </div>
              </div>

              {/* Business hours */}
              <div>
                <h2 className="text-lg font-bold text-[#0f2644] mb-5 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-600" />
                  Business Hours
                </h2>
                <div className="space-y-2 text-sm">
                  {[
                    { day: "Monday – Friday", time: "9:00 AM – 6:00 PM IST" },
                    { day: "Saturday", time: "9:00 AM – 2:00 PM IST" },
                    { day: "Sunday", time: "Closed (WhatsApp open)" },
                  ].map(({ day, time }) => (
                    <div key={day} className="flex justify-between py-2 border-b border-slate-100">
                      <span className="text-slate-600">{day}</span>
                      <span className="text-[#0f2644] font-medium">{time}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact channels */}
              <div>
                <h2 className="text-lg font-bold text-[#0f2644] mb-5">Contact Channels</h2>
                <div className="space-y-3">
                  {contactChannels.map((ch) => (
                    <a
                      key={ch.value}
                      href={ch.href}
                      target={ch.href.startsWith("http") ? "_blank" : undefined}
                      rel={ch.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="flex items-center gap-4 p-4 border border-slate-100 rounded-sm hover:border-blue-200 hover:bg-blue-50/50 transition-all group"
                    >
                      <div className="w-9 h-9 bg-slate-100 rounded-sm flex items-center justify-center shrink-0 group-hover:bg-blue-100 transition-colors">
                        <ch.icon className={`w-4 h-4 ${ch.color}`} />
                      </div>
                      <div>
                        <p className="text-xs text-slate-400 font-medium uppercase tracking-wide">
                          {ch.label}
                        </p>
                        <p className="text-[#0f2644] font-semibold text-sm">{ch.value}</p>
                        <p className="text-xs text-slate-400">{ch.sub}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Inquiry form — right */}
            <div className="lg:col-span-3">
              <div className="border border-slate-200 rounded-sm">
                <div className="bg-[#07192f] px-8 py-6 rounded-t-sm">
                  <h2 className="text-white font-bold text-xl">Send an Inquiry</h2>
                  <p className="text-blue-200/50 text-sm mt-1">
                    Fill in your details and we&apos;ll respond with a detailed
                    quotation within 4 business hours.
                  </p>
                </div>
                <div className="p-8">
                  <InquiryForm />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Departments */}
      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-bold text-[#0f2644] mb-8">
            Department Contacts
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {departments.map((dept) => (
              <div
                key={dept.name}
                className="bg-white border border-slate-200 rounded-sm p-5 hover:border-blue-200 transition-colors"
              >
                <h3 className="text-sm font-bold text-[#0f2644] mb-3">{dept.name}</h3>
                <a
                  href={`mailto:${dept.contact}`}
                  className="block text-xs text-blue-600 hover:underline mb-1"
                >
                  {dept.contact}
                </a>
                <a
                  href={`tel:${dept.phone.replace(/\s/g, "")}`}
                  className="block text-xs text-slate-500 hover:text-blue-600 transition-colors"
                >
                  {dept.phone}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="bg-[#0a1f38] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h2 className="text-white font-bold text-xl mb-2">
                Visit Our Manufacturing Facility
              </h2>
              <p className="text-blue-200/50 text-sm max-w-md">
                We welcome factory visits from architects, consultants, and
                project managers. See our tempering furnaces, quality lab, and
                processing lines in action.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href="https://wa.me/919876543210?text=I%20would%20like%20to%20schedule%20a%20factory%20visit%20to%20Uniico%20Glass."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 hover:bg-green-500 text-white text-sm font-semibold px-6 py-3 rounded-sm transition-colors flex items-center gap-2"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Schedule Visit on WhatsApp
              </a>
              <a
                href="tel:+919876543210"
                className="border border-blue-600/40 text-blue-200 hover:bg-blue-900/40 text-sm font-semibold px-6 py-3 rounded-sm transition-colors"
              >
                Call to Book
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
