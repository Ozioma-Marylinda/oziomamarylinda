
"use client";

import {
  useActionState,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  sendContactMessage,
  type ContactFormState,
} from "@/src/app/contact/actions";

const initialState: ContactFormState = {
  success: false,
  message: "",
};

export default function ContactForm() {
  const [state, formAction, isPending] = useActionState(
    sendContactMessage,
    initialState,
  );

  const formRef = useRef<HTMLFormElement>(null);

  const handleSuccess = useCallback(() => {
    formRef.current?.reset();
  }, []);

  return (
    <form
      ref={formRef}
      action={formAction}
      className="grid w-full min-w-0 gap-6"
    >
      {/* Name */}
      <div className="grid min-w-0 gap-2">
        <label htmlFor="name" className="text-base text-white">
          Name
        </label>

        <input
          id="name"
          name="name"
          type="text"
          required
          minLength={2}
          placeholder="Your name"
          className="box-border w-full min-w-0 rounded-md border border-gray-400 bg-transparent p-3 text-base text-white outline-none transition-colors focus:border-blue-500"
          aria-describedby={
            state.errors?.name ? "name-error" : undefined
          }
        />

        {state.errors?.name && (
          <p id="name-error" className="text-sm text-red-500">
            {state.errors.name[0]}
          </p>
        )}
      </div>

      {/* Email */}
      <div className="grid min-w-0 gap-2">
        <label htmlFor="email" className="text-base text-white">
          Email
        </label>

        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="you@example.com"
          className="box-border w-full min-w-0 rounded-md border border-gray-400 bg-transparent p-3 text-base text-white outline-none transition-colors focus:border-blue-500"
          aria-describedby={
            state.errors?.email ? "email-error" : undefined
          }
        />

        {state.errors?.email && (
          <p id="email-error" className="text-sm text-red-500">
            {state.errors.email[0]}
          </p>
        )}
      </div>

      {/* Message */}
      <div className="grid min-w-0 gap-2">
        <label htmlFor="message" className="text-base text-white">
          Message
        </label>

        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          rows={6}
          placeholder="Tell me about your project..."
          className="box-border w-full min-w-0 resize-y rounded-md border border-gray-400 bg-transparent p-3 text-base text-white outline-none transition-colors focus:border-blue-500"
          aria-describedby={
            state.errors?.message ? "message-error" : undefined
          }
        />

        {state.errors?.message && (
          <p id="message-error" className="text-sm text-red-500">
            {state.errors.message[0]}
          </p>
        )}
      </div>

      {/* Submit button */}
      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-md bg-blue-50 px-6 py-3 text-lg font-medium text-blue-600 transition-colors hover:bg-blue-100 disabled:cursor-not-allowed disabled:opacity-50 sm:w-fit"
      >
        {isPending ? "Sending..." : "Send Message"}
      </button>

      {/* Success and error messages */}
      {state.message && (
        <FormMessage
          message={state.message}
          success={state.success}
          onSuccess={handleSuccess}
        />
      )}
    </form>
  );
}

function FormMessage({
  message,
  success,
  onSuccess,
}: {
  message: string;
  success: boolean;
  onSuccess: () => void;
}) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (success) {
      onSuccess();
    }

    const timer = setTimeout(() => {
      setVisible(false);
    }, 30000);

    return () => clearTimeout(timer);
  }, [success, onSuccess]);

  if (!visible) {
    return null;
  }

  return (
    <p
      aria-live="polite"
      className={success ? "text-green-600" : "text-red-500"}
    >
      {message}
    </p>
  );
}
