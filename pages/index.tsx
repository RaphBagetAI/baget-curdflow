import React, { useState } from "react";

const ARTISAN_CATALOG_DB_ID = "59826703-aed4-4a42-942d-e5b1be43b514";
const RESTAURANT_WAITLIST_DB_ID = "0a3dc28f-135f-448a-896b-c3b4e52540fe";

export default function Home() {
  const [producerForm, setProducerForm] = useState({
    producerName: "",
    cheeseTypes: "",
    region: "",
    pricing: "",
  });

  const [chefForm, setChefForm] = useState({
    email: "",
    name: "",
    role: "",
  });

  const [producerStatus, setProducerStatus] = useState("");
  const [chefStatus, setChefStatus] = useState("");

  async function handleProducerSubmit(event: React.FormEvent) {
    event.preventDefault();
    setProducerStatus("");
    try {
      const res = await fetch(
        `https://app.baget.ai/api/public/databases/${ARTISAN_CATALOG_DB_ID}/rows`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            data: {
              producer_name: producerForm.producerName,
              cheese_types: producerForm.cheeseTypes,
              region: producerForm.region,
              pricing: producerForm.pricing,
            },
          }),
        }
      );
      if (res.ok) {
        setProducerStatus("Thanks for submitting your catalog entry.");
        setProducerForm({ producerName: "", cheeseTypes: "", region: "", pricing: "" });
      } else {
        setProducerStatus("Error submitting. Please try again.");
      }
    } catch {
      setProducerStatus("Error submitting. Please try again.");
    }
  }

  async function handleChefSubmit(event: React.FormEvent) {
    event.preventDefault();
    setChefStatus("");
    try {
      const res = await fetch(
        `https://app.baget.ai/api/public/databases/${RESTAURANT_WAITLIST_DB_ID}/rows`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            data: {
              email: chefForm.email,
              name: chefForm.name,
              role: chefForm.role,
            },
          }),
        }
      );
      if (res.ok) {
        setChefStatus("Thanks for joining the waitlist.");
        setChefForm({ email: "", name: "", role: "" });
      } else {
        setChefStatus("Error submitting. Please try again.");
      }
    } catch {
      setChefStatus("Error submitting. Please try again.");
    }
  }

  return (
    <main className="min-h-screen bg-cream text-black font-work-sans">
      <section className="max-w-6xl mx-auto p-8 grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="producer-section border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <h1 className="text-4xl font-space-mono uppercase mb-6">
            CurdFlow for Producers
          </h1>
          <p className="mb-4">
            Automate your artisan cheese orders and manage subscriptions with ease.
          </p>
          <form onSubmit={handleProducerSubmit} className="space-y-4">
            <input
              aria-label="Producer Name"
              className="w-full border-4 border-black p-3 text-black font-work-sans"
              placeholder="Producer Name"
              value={producerForm.producerName}
              onChange={(e) => setProducerForm({ ...producerForm, producerName: e.target.value })}
              required
            />

            <input
              aria-label="Types of Cheese"
              className="w-full border-4 border-black p-3 text-black font-work-sans"
              placeholder="Types of Cheese (comma separated)"
              value={producerForm.cheeseTypes}
              onChange={(e) => setProducerForm({ ...producerForm, cheeseTypes: e.target.value })}
              required
            />

            <input
              aria-label="Region"
              className="w-full border-4 border-black p-3 text-black font-work-sans"
              placeholder="Region"
              value={producerForm.region}
              onChange={(e) => setProducerForm({ ...producerForm, region: e.target.value })}
              required
            />

            <input
              aria-label="Pricing Info"
              className="w-full border-4 border-black p-3 text-black font-work-sans"
              placeholder="Pricing Info"
              value={producerForm.pricing}
              onChange={(e) => setProducerForm({ ...producerForm, pricing: e.target.value })}
              required
            />

            <button
              type="submit"
              className="w-full bg-electric-blue text-cream font-space-mono uppercase p-3 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-electric-blue-dark"
            >
              Submit Catalog
            </button>
          </form>
          {producerStatus && <p className="mt-2 font-bold">{producerStatus}</p>}
        </div>

        <div className="chef-section border-4 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <h1 className="text-4xl font-space-mono uppercase mb-6">
            CurdFlow for Chefs
          </h1>
          <p className="mb-4">
            Get early access to the easiest way to order artisan cheese from local makers.
          </p>
          <form onSubmit={handleChefSubmit} className="space-y-4">
            <input
              aria-label="Your Email"
              type="email"
              className="w-full border-4 border-black p-3 text-black font-work-sans"
              placeholder="Your Email"
              value={chefForm.email}
              onChange={(e) => setChefForm({ ...chefForm, email: e.target.value })}
              required
            />

            <input
              aria-label="Your Name"
              className="w-full border-4 border-black p-3 text-black font-work-sans"
              placeholder="Your Name"
              value={chefForm.name}
              onChange={(e) => setChefForm({ ...chefForm, name: e.target.value })}
            />

            <input
              aria-label="Your Role"
              className="w-full border-4 border-black p-3 text-black font-work-sans"
              placeholder="Your Role (Chef, Manager, Owner)"
              value={chefForm.role}
              onChange={(e) => setChefForm({ ...chefForm, role: e.target.value })}
            />

            <button
              type="submit"
              className="w-full bg-hot-pink text-cream font-space-mono uppercase p-3 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-hot-pink-dark"
            >
              Join Waitlist
            </button>
          </form>
          {chefStatus && <p className="mt-2 font-bold">{chefStatus}</p>}
        </div>
      </section>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Mono&family=Work+Sans&display=swap');

        :root {
          --cream: #FFFCE1;
          --black: #000000;
          --electric-blue: #4361EE;
          --electric-blue-dark: #2e44c1;
          --hot-pink: #FF006E;
          --hot-pink-dark: #b9004b;
        }

        html, body {
          margin: 0;
          padding: 0;
          background: var(--cream);
          color: var(--black);
          font-family: 'Work Sans', sans-serif;
        }

        .font-space-mono {
          font-family: 'Space Mono', monospace;
          letter-spacing: 0.1em;
        }

        .uppercase {
          text-transform: uppercase;
        }

        button {
          cursor: pointer;
          transition: background-color 0.2s ease;
        }

        input, button {
          outline: none;
        }

        .border-black {
          border-color: var(--black);
        }

        .bg-electric-blue {
          background-color: var(--electric-blue);
        }

        .bg-electric-blue-dark:hover {
          background-color: var(--electric-blue-dark);
        }

        .bg-hot-pink {
          background-color: var(--hot-pink);
        }

        .bg-hot-pink-dark:hover {
          background-color: var(--hot-pink-dark);
        }

        .text-cream {
          color: var(--cream);
        }
      `}</style>
    </main>
  );
}
