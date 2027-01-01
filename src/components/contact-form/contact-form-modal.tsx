"use client";

import { Dispatch, Fragment, SetStateAction, useState } from "react";

import { Dialog, Transition } from "@headlessui/react";
import { MessageCircle, XIcon } from "lucide-react";

import ContactForm, {
  type ContactFormValues,
} from "@/components/contact-form/contact-form";
import ContactMailToast, {
  type MailSentToastState,
} from "@/components/contact-form/contact-mail-toast";

export interface ContactFormModelProps {
  showModal: boolean;
  setShowModal: Dispatch<SetStateAction<boolean>>;
}

export default function ContactFormModal({
  showModal,
  setShowModal,
}: ContactFormModelProps) {
  const [isSendingMail, setIsSendingMail] = useState(false);
  // Set when the browser blocks the WhatsApp tab, so we can offer a direct link.
  const [blockedUrl, setBlockedUrl] = useState<string | null>(null);
  const [toastState, setToastState] = useState<MailSentToastState>({
    type: null,
    value: false,
    message: "",
  });

  const closeModal = () => {
    setBlockedUrl(null);
    setShowModal(false);
  };

  const handleSubmit = async (values: ContactFormValues) => {
    setIsSendingMail(true);
    try {
      // Format message for WhatsApp with professional structure
      // Build message with proper formatting, then encode the entire string
      const messageText = `Hello! I'm reaching out through your portfolio website.

📋 *CONTACT INFORMATION*

👤 *Name:* ${values.name}
📧 *Email:* ${values.email}
📌 *Subject:* ${values.subject}

💬 *MESSAGE*

${values.message}

Looking forward to hearing from you!`;

      // Encode the entire message for URL
      const encodedMessage = encodeURIComponent(messageText);

      // Get phone number from siteMetadata (remove spaces and + for WhatsApp URL)
      const phoneNumber = "917736473741"; // WhatsApp format: country code + number without +
      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

      // Open WhatsApp in new tab
      const whatsappWindow = window.open(whatsappUrl, "_blank");

      if (!whatsappWindow) {
        setBlockedUrl(whatsappUrl);
        setToastState({
          type: "warning",
          value: true,
          message: "Your browser blocked WhatsApp",
        });
        setIsSendingMail(false);
        return;
      }

      whatsappWindow.opener = null;
      setBlockedUrl(null);

      setToastState({
        type: "success",
        value: true,
        message: "Press send in WhatsApp to finish",
      });

      // Close modal after a short delay
      setTimeout(() => {
        closeModal();
      }, 500);
    } catch {
      setToastState({
        type: "failure",
        value: true,
        message: "Unable to open WhatsApp",
      });
    }
    setIsSendingMail(false);
  };
  return (
    <>
      <Transition show={showModal} as={Fragment}>
        <Dialog as="div" className="z-[999999]" onClose={closeModal}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-zinc-600/30 backdrop-blur-md" />
          </Transition.Child>
          <div className="fixed inset-0 z-[9999] flex items-center justify-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 top-full"
              enterTo="opacity-100 top-16"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 top-16"
              leaveTo="opacity-0 top-full"
            >
              <Dialog.Panel className="absolute m-4 w-[95%] max-w-xl overflow-y-auto rounded-2xl border-2 border-accent/20 bg-accent px-6 py-8 shadow-lg shadow-accent/10 md:px-10 md:py-16">
                <div className="flex items-center justify-between">
                  <Dialog.Title className="flex items-center gap-1 text-2xl font-semibold text-background sm:gap-2 md:text-4xl">
                    <MessageCircle className="h-8 w-8 sm:h-10 sm:w-10" />
                    <span>Send Message</span>
                  </Dialog.Title>
                  <button
                    type="button"
                    aria-label="Close"
                    className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-accent bg-background p-2 text-sm text-accent transition-transform hover:scale-[1.05] hover:bg-background"
                    onClick={closeModal}
                  >
                    <XIcon className="h-full w-full text-accent" />
                  </button>
                </div>
                {/* Editing the form makes the prepared link outdated. */}
                <div onChange={() => setBlockedUrl(null)}>
                  <ContactForm
                    isSubmitting={isSendingMail}
                    handleSubmit={handleSubmit}
                  />
                </div>
                {blockedUrl && (
                  <p
                    role="alert"
                    className="mt-4 text-center font-medium text-background"
                  >
                    Your message has not been sent yet.{" "}
                    <a
                      href={blockedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={closeModal}
                      className="font-bold underline underline-offset-2"
                    >
                      Open WhatsApp to send it
                    </a>
                  </p>
                )}
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </Dialog>
      </Transition>
      <ContactMailToast toastState={toastState} showToast={setToastState} />
    </>
  );
}
