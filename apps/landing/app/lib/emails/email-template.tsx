import * as React from "react";

export function EmailTemplate() {
  return (
    <div className="font-sans p-8 max-w-xl mx-auto bg-white">
      <h1 className="text-2xl font-bold mb-4">You’re on the waitlist!</h1>
      <p className="text-base leading-relaxed mb-4">
        You just saved yourself from ever emailing links to yourself again.
      </p>
      <p className="text-base leading-relaxed mb-4">
        Hoku lets you copy something on one device and instantly paste it on
        another — Mac, Windows, Linux, or mobile. No more workarounds.
      </p>
      <p className="text-base leading-relaxed mb-6">
        We’ll notify you as soon as your access is ready. In the meantime,
        follow us on Twitter to stay in the loop.
      </p>
      <a
        href="https://twitter.com/tryhoku"
        className="inline-block mt-2 px-6 py-3 bg-black text-white font-semibold rounded-md"
      >
        Follow us on Twitter
      </a>
    </div>
  );
}
