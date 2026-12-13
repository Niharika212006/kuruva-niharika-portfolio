import { ArrowDownToLine, ExternalLink, FileText, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import type { AchievementCert } from '../data/portfolio';
import { useDialogLightDismiss } from '../utils/dialogLightDismiss';

interface CertificateDialogProps {
  certificate: AchievementCert | null;
  onClose: () => void;
}

export function CertificateDialog({ certificate, onClose }: CertificateDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useDialogLightDismiss(dialogRef, onClose);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (certificate && !dialog.open) {
      dialog.showModal();
    } else if (!certificate && dialog.open) {
      dialog.close();
    }
  }, [certificate]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };
    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby={certificate ? `cert-title-${certificate.id}` : undefined}
      className="portfolio-modal"
    >
      {certificate && (
        <div className="flex max-h-[calc(100svh-2rem)] flex-col">
          <div className="flex items-start justify-between gap-4 border-b border-[#243044] bg-[#101827] px-5 py-4 sm:px-6">
            <div>
              <p className="font-['JetBrains_Mono'] text-xs text-[#60A5FA]">
                {certificate.issuer} · {certificate.date}
              </p>
              <h1
                id={`cert-title-${certificate.id}`}
                className="mt-1 font-['Space_Grotesk'] text-lg font-bold text-[#F8FAFC] sm:text-xl"
              >
                {certificate.title}
              </h1>
              {certificate.credentialId && (
                <p className="mt-1 font-['JetBrains_Mono'] text-xs text-[#94A3B8]">
                  Credential ID: <span className="text-[#E2E8F0]">{certificate.credentialId}</span>
                </p>
              )}
            </div>

            <button
              type="button"
              autoFocus
              onClick={() => dialogRef.current?.close()}
              aria-label="Close certificate preview"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#243044] bg-[#0B1120] text-[#94A3B8] hover:border-[#60A5FA]/60 hover:text-[#F8FAFC]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="overflow-y-auto bg-[#080C16] p-4 sm:p-6">
            {certificate.fileUrl && certificate.fileType === 'image' && (
              <div className="overflow-hidden rounded-xl border border-[#243044] bg-[#0B1120]">
                <img
                  src={certificate.fileUrl}
                  alt={`${certificate.title} issued by ${certificate.issuer}`}
                  className="mx-auto max-h-[65svh] w-auto object-contain"
                />
              </div>
            )}

            {certificate.fileUrl && certificate.fileType === 'pdf' && (
              <div className="space-y-3">
                <div className="overflow-hidden rounded-xl border border-[#243044] bg-[#0B1120]">
                  <iframe
                    title={`${certificate.title} PDF certificate`}
                    src={`${certificate.fileUrl}#view=FitH`}
                    className="h-[60svh] w-full bg-white"
                  />
                </div>
                <p className="flex items-center gap-2 text-xs text-[#94A3B8]">
                  <FileText className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                  <span>
                    If your browser blocks inline PDF previews, use the Open or Download button below.
                  </span>
                </p>
              </div>
            )}

            <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1]">{certificate.summary}</p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#243044] bg-[#0D1322] px-5 py-3.5 sm:px-6">
            <div className="flex flex-wrap items-center gap-2.5">
              {certificate.fileUrl && (
                <a
                  href={certificate.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#60A5FA] px-3.5 py-2 text-xs font-semibold text-[#080C16] hover:bg-[#93C5FD] sm:text-sm"
                >
                  <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
                  <span>Open / Download Certificate</span>
                </a>
              )}
              {certificate.verifyUrl && (
                <a
                  href={certificate.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#243044] bg-[#111827] px-3.5 py-2 text-xs font-medium text-[#F8FAFC] hover:border-[#60A5FA]/60 hover:text-[#60A5FA] sm:text-sm"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>Issuer Verification Portal</span>
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="inline-flex min-h-10 items-center rounded-lg border border-[#243044] px-4 py-2 text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC] sm:text-sm"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
