
'use client'

import { Formik, Field, Form, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useState } from 'react';
import axios from "axios";

export default function Contact() {
  const [sendStatus, setSendStatus] = useState<
    "success" | "sending" | "err" | null
  >(null);

  return (
    <section
      id="contact"
      className="bg-[#1D1D1D] text-[#f5f4ed] px-6 py-16 md:py-32 border-b-white"
    >
      <div className="mx-auto max-w-7xl">

        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-24">

          {/* Introduction */}
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-[#F4F1E0]/50 mb-6">
              Start a conversation
            </p>

            <h2 className="text-4xl md:text-5xl lg:text-6xl leading-tight tracking-tight mb-8 text-green-700">
              Let's talk about what matters.
            </h2>

            <p className="text-lg md:text-xl leading-relaxed text-[#F4F1E0]/70 max-w-lg">
              Whether you need specialist advice, support with a
              particular challenge or simply want to explore how
              we might work together, we'd be pleased to hear from you.
            </p>

            <div className="mt-12 pt-8 border-t border-[#F4F1E0]/20">
              <p className="text-sm text-[#F4F1E0]/50 mb-2">
                Prefer email?
              </p>

              <a
                href="mailto:Hello@CommonGoodGovernance.com.au"
                className="text-lg hover:text-green-600 hover:underline transition-colors"
              >
                Hello@CommonGoodGovernance.com.au
              </a>
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:pt-4">

            <Formik
              initialValues={{
                name: '',
                email: '',
                message: '',
              }}

              validationSchema={Yup.object({
                name: Yup.string()
                  .max(30, 'Must be 30 characters or less')
                  .required('Please enter your name'),

                email: Yup.string()
                  .email('Please enter a valid email address')
                  .required('Please enter your email'),

                message: Yup.string()
                  .max(500, 'Must be 500 characters or less')
                  .required('Please enter a message')
              })}

              onSubmit={async (values, actions) => {
                setSendStatus("sending");

                try {
                  const res = await axios.post("/api", values);

                  if (res.status !== 201) {
                    throw new Error("Message failed to send");
                  }

                  setSendStatus("success");
                  actions.resetForm();

                } catch (error) {
                  console.error(error);
                  setSendStatus("err");

                } finally {
                  actions.setSubmitting(false);
                }
              }}
            >
              {(props) => (
                <Form className="flex flex-col gap-6">

                  {/* Name */}
                  <div>
                    <label
                      htmlFor="name-input"
                      className="block text-sm font-medium mb-2"
                    >
                      Name
                    </label>

                    <Field
                      id="name-input"
                      type="text"
                      name="name"
                      autoComplete="name"
                      className="w-full bg-white text-[#1D1D1D] rounded-md p-3 outline-none border border-transparent focus:border-[#EB5027] focus:ring-2 focus:ring-[#EB5027]/30"
                    />

                    <ErrorMessage name="name">
                      {msg => (
                        <p className="text-sm text-[#EB5027] mt-2">
                          {msg}
                        </p>
                      )}
                    </ErrorMessage>
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email-input"
                      className="block text-sm font-medium mb-2"
                    >
                      Email
                    </label>

                    <Field
                      id="email-input"
                      type="email"
                      name="email"
                      autoComplete="email"
                      className="w-full bg-white text-[#1D1D1D] rounded-md p-3 outline-none border border-transparent focus:border-[#EB5027] focus:ring-2 focus:ring-[#EB5027]/30"
                    />

                    <ErrorMessage name="email">
                      {msg => (
                        <p className="text-sm text-[#EB5027] mt-2">
                          {msg}
                        </p>
                      )}
                    </ErrorMessage>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="msg-text"
                      className="block text-sm font-medium mb-2"
                    >
                      How can we help?
                    </label>

                    <Field
                      as="textarea"
                      id="msg-text"
                      name="message"
                      rows="5"
                      maxLength="500"
                      className="w-full bg-white text-[#1D1D1D] rounded-md p-3 outline-none resize-y border border-transparent focus:border-[#EB5027] focus:ring-2 focus:ring-[#EB5027]/30"
                    />

                    <div className="flex justify-between mt-2">
                      <ErrorMessage name="message">
                        {msg => (
                          <p className="text-sm text-[#EB5027]">
                            {msg}
                          </p>
                        )}
                      </ErrorMessage>

                      <p className="text-xs text-[#F4F1E0]/40 ml-auto">
                        {props.values.message.length}/500
                      </p>
                    </div>
                  </div>

                  {/* Submit */}
                  <button
                    disabled={props.isSubmitting}
                    type="submit"
                    className="bg-green-700 hover:bg-green-800 hover:underline cursor-pointer text-white font-semibold px-8 py-3 rounded-md self-start  transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    {props.isSubmitting ? "Sending..." : "Send message"}
                  </button>

                  {/* Response messages */}
                  <div aria-live="polite" role="status">

                    {sendStatus === "success" && (
                      <div className="border-l-2 border-[#3077B5] pl-4 py-2">
                        <h3 className="font-semibold mb-1">
                          Message received!
                        </h3>
                        <p className="text-[#F4F1E0]/70">
                          Thank you for getting in touch.
                          We'll get back to you as soon as possible.
                        </p>
                      </div>
                    )}

                    {sendStatus === "err" && (
                      <div className="border-l-2 border-[#EB5027] pl-4 py-2">
                        <h3 className="font-semibold mb-1">
                          Message failed to send.
                        </h3>
                        <p className="text-[#F4F1E0]/70">
                          Please try again or email us directly at{" "}
                          <a
                            href="mailto:Hello@CommonGoodGovernance.com.au"
                            className="underline hover:text-[#EB5027]"
                          >
                            Hello@CommonGoodGovernance.com.au
                          </a>.
                        </p>
                      </div>
                    )}

                  </div>

                </Form>
              )}
            </Formik>

          </div>
        </div>
      </div>
    </section>
  );
}
