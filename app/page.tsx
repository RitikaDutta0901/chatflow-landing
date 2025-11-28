import Link from "next/link";

export default function Home() {
  const plans = [
    {
      name: "Starter",
      price: "₹799",
      period: "/month",
      description: "Perfect for small teams getting started",
      features: [
        "Up to 1,000 conversations/month",
        "Basic chatbot customization",
        "Email support",
        "Knowledge base integration",
        "Basic analytics",
      ],
      buttonText: "Start Free Trial",
      highlighted: false,
      badge: "",
    },
    {
      name: "Growth",
      price: "₹1,999",
      period: "/month",
      description: "For growing businesses scaling support",
      features: [
        "Up to 10,000 conversations/month",
        "Advanced customization",
        "Priority support",
        "Multiple knowledge bases",
        "Advanced analytics & reports",
        "Custom AI training",
        "API access",
      ],
      buttonText: "Get Started",
      highlighted: true,
      badge: "Most Popular",
    },
    {
      name: "Scale",
      price: "Custom",
      period: "",
      description: "For enterprises with high volume needs",
      features: [
        "Unlimited conversations",
        "White-label solution",
        "Dedicated account manager",
        "Custom integrations",
        "Advanced security features",
        "SLA guarantee",
        "Custom AI models",
        "Multi-language support",
      ],
      buttonText: "Contact Sales",
      highlighted: false,
      badge: "",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      {/* Navbar */}
      <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/10">
              <span className="text-lg font-semibold text-emerald-400">CF</span>
            </div>
            <span className="text-sm font-semibold tracking-wide text-slate-100">
              ChatFlow
            </span>
          </div>
          <nav className="hidden gap-6 text-sm text-slate-300 md:flex">
            <a href="#features" className="hover:text-emerald-400">
              Features
            </a>
            <a href="#testimonials" className="hover:text-emerald-400">
              Testimonials
            </a>
            <a href="#pricing" className="hover:text-emerald-400">
              Pricing
            </a>
          </nav>
          <Link
            href="#pricing"
            className="rounded-full bg-emerald-500 px-4 py-2 text-xs font-medium text-slate-950 shadow-md hover:bg-emerald-400"
          >
            Get Started
          </Link>
        </div>
      </header>

      {/* Hero Section (from Vercel v0, adapted) */}
      <section id="hero" className="relative overflow-hidden border-b border-slate-800 bg-slate-950">
        {/* blurred circles background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 right-1/4 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl opacity-30"></div>
          <div className="absolute bottom-1/4 left-1/3 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl opacity-20"></div>
        </div>

        {/* Main content */}
        <div className="relative z-10 flex min-h-[70vh] items-center justify-center px-4 py-16 sm:px-6 lg:px-8 md:py-24">
          <div className="w-full max-w-3xl text-center">
            {/* Subtitle badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/70 px-4 py-2 text-sm text-slate-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
              <span>AI-Powered Conversations</span>
            </div>

            {/* Main heading */}
            <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl">
              Transform your support with{" "}
              <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                intelligent chatbots
              </span>
            </h1>

            {/* Subtext */}
            <p className="mb-8 text-balance text-lg text-slate-300 sm:text-xl">
              Deliver instant, personalised customer support 24/7. ChatFlow understands
              context, learns from interactions, and integrates with your existing workflows.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center sm:gap-3">
              <Link
                href="#pricing"
                className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg hover:bg-emerald-400"
              >
                Get started free
              </Link>
              <a
                href="#features"
                className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-transparent px-6 py-3 text-sm font-semibold text-slate-100 hover:border-emerald-400 hover:bg-slate-900/70"
              >
                Watch demo
              </a>
            </div>

            {/* Trust indicator */}
            <div className="mt-12 flex flex-col items-center gap-4">
              <p className="text-sm text-slate-400">
                Trusted by fast-growing teams and founders
              </p>
              <div className="flex flex-wrap justify-center gap-6 sm:gap-8 text-slate-500">
                {["TechCorp", "StartupXYZ", "Enterprise Co", "Global Brand"].map(
                  (company) => (
                    <div
                      key={company}
                      className="text-sm font-medium opacity-70 transition-opacity hover:opacity-100"
                    >
                      {company}
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        id="features"
        className="border-b border-slate-800 bg-slate-950 py-16"
      >
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-semibold text-slate-50 md:text-3xl">
              Everything you need to automate your support
            </h2>
            <p className="mt-2 text-sm text-slate-400 md:text-base">
              No-code flows, templates, and analytics ready from day one.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
              <h3 className="text-sm font-semibold text-slate-50">
                WhatsApp & Website in one inbox
              </h3>
              <p className="mt-2 text-xs text-slate-400">
                Connect WhatsApp Business and your web chat. View and answer all
                conversations in a single clean dashboard.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
              <h3 className="text-sm font-semibold text-slate-50">
                No-code automation flows
              </h3>
              <p className="mt-2 text-xs text-slate-400">
                Design greeting flows, FAQs, lead capture, and booking flows
                without writing a single line of code.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
              <h3 className="text-sm font-semibold text-slate-50">
                Real-time analytics
              </h3>
              <p className="mt-2 text-xs text-slate-400">
                Track conversations, response time, and conversion rate so you
                can see exactly how ChatFlow helps your business grow.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section
        id="testimonials"
        className="border-b border-slate-800 bg-slate-900 py-16"
      >
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-semibold text-slate-50 md:text-3xl">
              Loved by small teams and solo founders
            </h2>
            <p className="mt-2 text-sm text-slate-400 md:text-base">
              Teams use ChatFlow to reply faster and never miss a lead.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <TestimonialCard
              quote="We turned 60% more WhatsApp enquiries into paying customers within the first month."
              name="Aman Verma"
              role="Founder, LocalFit Studio"
            />
            <TestimonialCard
              quote="ChatFlow handles most of our basic support, so my team can focus on complex cases."
              name="Priya Shah"
              role="Operations, EduBridge"
            />
            <TestimonialCard
              quote="Set up took less than 30 minutes. The pre-built flows saved us a lot of time."
              name="Rahul Mehta"
              role="Owner, Mehta Electronics"
            />
          </div>
        </div>
      </section>

      {/* Pricing Section (from Vercel v0, adapted) */}
      <section
        id="pricing"
        className="border-b border-slate-800 bg-slate-950 py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-6xl">
          {/* Section Header */}
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-semibold text-slate-50 md:text-3xl">
              Plans and Pricing
            </h2>
            <p className="mt-2 text-sm text-slate-400 md:text-base">
              Choose the perfect plan for your team. Upgrade or downgrade at any time.
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-6">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative flex flex-col rounded-2xl border p-8 transition-all ${
                  plan.highlighted
                    ? "border-emerald-500 bg-slate-900/80 shadow-xl shadow-emerald-500/20 scale-[1.02]"
                    : "border-slate-800 bg-slate-900/60"
                }`}
              >
                {/* Badge for highlighted plan */}
                {plan.badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center rounded-full bg-emerald-500 px-4 py-1 text-sm font-medium text-slate-950">
                      {plan.badge}
                    </span>
                  </div>
                )}

                {/* Plan Header */}
                <div className="mb-6">
                  <h3 className="mb-2 text-2xl font-bold text-slate-50">
                    {plan.name}
                  </h3>
                  <p className="mb-4 text-sm text-slate-400">
                    {plan.description}
                  </p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-slate-50">
                      {plan.price}
                    </span>
                    {plan.period && (
                      <span className="text-slate-400">{plan.period}</span>
                    )}
                  </div>
                </div>

                {/* CTA Button */}
                <button
                  className={`mb-6 w-full rounded-full px-4 py-2 text-sm font-semibold ${
                    plan.highlighted
                      ? "bg-emerald-500 text-slate-950 hover:bg-emerald-400"
                      : "border border-slate-700 text-slate-100 hover:border-emerald-400 hover:text-emerald-300"
                  }`}
                >
                  {plan.buttonText}
                </button>

                {/* Features List */}
                <ul className="flex-1 space-y-3">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3 text-sm text-slate-200">
                      <span className="mt-1 inline-flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500/20 text-[10px] text-emerald-300">
                        ✓
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-10 text-center text-sm text-slate-400">
            <p className="mb-3">
              Need a custom plan for your organisation?
            </p>
            <button className="rounded-full border border-slate-700 px-5 py-2 text-xs font-medium text-slate-100 hover:border-emerald-400 hover:text-emerald-300">
              Talk to sales →
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-500 md:flex-row">
          <p>© {new Date().getFullYear()} ChatFlow. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#hero" className="hover:text-emerald-300">
              Home
            </a>
            <a href="#features" className="hover:text-emerald-300">
              Features
            </a>
            <a href="#pricing" className="hover:text-emerald-300">
              Pricing
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}

type TestimonialProps = {
  quote: string;
  name: string;
  role: string;
};

function TestimonialCard({ quote, name, role }: TestimonialProps) {
  return (
    <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
      <p className="text-xs text-slate-200">“{quote}”</p>
      <div className="mt-4 text-xs">
        <p className="font-semibold text-slate-50">{name}</p>
        <p className="text-slate-400">{role}</p>
      </div>
    </div>
  );
}
