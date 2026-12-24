import { Link } from "react-router-dom";
import SEO from "../components/SEO";

const services = [
  {
    name: "Washing machine repair",
    path: "/services/washing-machine-repair",
    description: "Help with washing, draining, spinning and other common machine problems.",
  },
  {
    name: "Microwave oven repair",
    path: "/services/microwave-repair",
    description: "Repair support for heating, controls, turntables and other faults.",
  },
  {
    name: "Dishwasher repair",
    path: "/services/dishwasher-repair",
    description: "Troubleshooting for leaks, drainage and cleaning performance issues.",
  },
  {
    name: "Clothes dryer repair",
    path: "/services/dryer-repair",
    description: "Service for heating, drying, noise and other dryer problems.",
  },
  {
    name: "RO water purifier repair",
    path: "/services/ro-repair",
    description: "Support for low water flow, leaks, filters and purifier maintenance.",
  },
  {
    name: "Kitchen chimney repair",
    path: "/services/chimney-repair",
    description: "Repair for weak suction, motor noise and chimney control issues.",
  },
];

export default function Services() {
  return (
    <main className="bg-white text-slate-900">
      <SEO
        title="Appliance Repair Services in Pune & PCMC | A1 Enterprises"
        description="Explore washing machine, microwave, dishwasher, dryer, RO and kitchen chimney repair services from A1 Enterprises in Pune and PCMC."
        path="/services"
      />

      <section className="bg-slate-50 px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="font-semibold uppercase tracking-[0.16em] text-cyan-800">
            A1 Enterprises · Pune &amp; PCMC
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-extrabold leading-tight sm:text-5xl">
            Home appliance repair services in Pune
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            Find repair and maintenance help for common home appliances. Choose a
            service below to see details and request an appointment.
          </p>

          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <li key={service.path}>
                <Link
                  to={service.path}
                  className="block h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-cyan-700 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-700"
                >
                  <h2 className="text-xl font-bold text-slate-900">
                    {service.name}
                  </h2>
                  <p className="mt-3 leading-7 text-slate-600">
                    {service.description}
                  </p>
                  <span className="mt-5 inline-block font-semibold text-cyan-800">
                    View service details →
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <p className="mt-10 text-slate-700">
            Need help choosing a service?{" "}
            <Link className="font-semibold text-cyan-800 underline" to="/contact">
              Contact A1 Enterprises
            </Link>
            .
          </p>
        </div>
      </section>
    </main>
  );
}
