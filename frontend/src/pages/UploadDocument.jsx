
import { useRef, useState } from "react";
import {
  UploadCloud,
  FileText,
  FileImage,
  X,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Sparkles,
  LoaderCircle,
  RefreshCw
} from "lucide-react";

import { extractDocument } from "../services/api";
import "./UploadDocument.css";

export default function UploadDocument() {
  const fileInputRef = useRef(null);

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  function selectFile(selectedFile) {
    setError("");
    setResult(null);

    if (!selectedFile) return;

    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png",
      "image/webp"
    ];

    if (!allowedTypes.includes(selectedFile.type)) {
      setError("Please upload a PDF, JPG, PNG or WEBP file.");
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      setError("File size must be less than 10 MB.");
      return;
    }

    setFile(selectedFile);

    setPreview((oldPreview) => {
      if (oldPreview) URL.revokeObjectURL(oldPreview);
      return URL.createObjectURL(selectedFile);
    });
  }

  function removeFile() {
    if (preview) URL.revokeObjectURL(preview);

    setFile(null);
    setPreview("");
    setResult(null);
    setError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  async function analyzeDocument() {
    if (!file) return;

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const data = await extractDocument(file);
      setResult(data);
    } catch (err) {
      setError(
        err.message.includes("Failed to fetch")
          ? "Backend is not connected yet. Start the FastAPI server before analyzing."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="upload-page">

      <div className="upload-header">
        <div>
          <p className="eyebrow">SMART DOCUMENT PROCESSING</p>
          <h1>Upload discharge summary</h1>
          <p className="upload-subtitle">
            Turn your hospital paperwork into a clear,
            personalised recovery plan.
          </p>
        </div>

        <div className="secure-badge">
          <ShieldCheck size={18} />
          Secure document processing
        </div>
      </div>

      <div className="upload-layout">

        <section className="upload-main panel">

          <div className="upload-section-title">
            <div>
              <h3>Your hospital document</h3>
              <p>Upload your discharge summary or prescription.</p>
            </div>
            <span className="small-tag">STEP 01</span>
          </div>

          {!file ? (
            <div
              className="drop-zone"
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => {
                event.preventDefault();
                selectFile(event.dataTransfer.files[0]);
              }}
              onClick={() => fileInputRef.current?.click()}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  fileInputRef.current?.click();
                }
              }}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.jpg,.jpeg,.png,.webp"
                hidden
                onChange={(event) =>
                  selectFile(event.target.files[0])
                }
              />

              <div className="upload-cloud-icon">
                <UploadCloud size={32} />
              </div>

              <h3>Drop your document here</h3>

              <p>
                or <span>browse files</span> from your device
              </p>

              <div className="file-format-tags">
                <span>PDF</span>
                <span>JPG</span>
                <span>PNG</span>
                <span>WEBP</span>
              </div>

              <small>Maximum file size: 10 MB</small>
            </div>
          ) : (
            <div className="selected-document">

              <div className="document-details">
                <div className="document-icon">
                  {file.type === "application/pdf" ? (
                    <FileText size={25} />
                  ) : (
                    <FileImage size={25} />
                  )}
                </div>

                <div className="document-name">
                  <strong>{file.name}</strong>
                  <span>
                    {(file.size / (1024 * 1024)).toFixed(2)} MB
                    · Uploaded locally
                  </span>
                </div>

                <button
                  className="remove-file"
                  onClick={removeFile}
                  aria-label="Remove file"
                >
                  <X size={19} />
                </button>
              </div>

              <div className="preview-heading">
                <strong>Document preview</strong>
                <span>Preview only</span>
              </div>

              {file.type === "application/pdf" ? (
                <iframe
                  src={preview}
                  title="PDF preview"
                  className="document-preview"
                />
              ) : (
                <img
                  src={preview}
                  alt="Uploaded discharge document"
                  className="image-preview"
                />
              )}
            </div>
          )}

          {error && (
            <div className="upload-error">
              <AlertCircle size={18} />
              {error}
            </div>
          )}

          <div className="upload-actions">
            <button
              className="analyze-button"
              onClick={analyzeDocument}
              disabled={!file || loading}
            >
              {loading ? (
                <>
                  <LoaderCircle className="spin" size={18} />
                  Analyzing document...
                </>
              ) : (
                <>
                  <Sparkles size={18} />
                  Analyze document
                </>
              )}
            </button>

            {file && (
              <button
                className="secondary-button"
                onClick={removeFile}
                disabled={loading}
              >
                <RefreshCw size={16} />
                Change file
              </button>
            )}
          </div>

          <div className="privacy-message">
            <ShieldCheck size={18} />
            <p>
              Use synthetic documents for this demonstration.
              Do not upload real patient information.
            </p>
          </div>

        </section>

        <aside className="upload-sidebar">

          <div className="panel upload-help">
            <h3>What we'll extract</h3>

            <div className="extract-item">
              <span className="extract-number">01</span>
              <div>
                <strong>Diagnosis</strong>
                <p>Reason for hospital admission and discharge.</p>
              </div>
            </div>

            <div className="extract-item">
              <span className="extract-number">02</span>
              <div>
                <strong>Medications</strong>
                <p>Names, doses, frequencies and durations.</p>
              </div>
            </div>

            <div className="extract-item">
              <span className="extract-number">03</span>
              <div>
                <strong>Follow-up dates</strong>
                <p>Appointments and recommended checkups.</p>
              </div>
            </div>

            <div className="extract-item">
              <span className="extract-number">04</span>
              <div>
                <strong>Warning signs</strong>
                <p>Symptoms requiring medical attention.</p>
              </div>
            </div>
          </div>

          <div className="panel ai-info">
            <div className="ai-info-icon">
              <Sparkles size={20} />
            </div>

            <h3>AI-powered extraction</h3>

            <p>
              AI will identify important information from your
              document. Every extracted field must be reviewed
              before it becomes part of a recovery plan.
            </p>

            <div className="ai-feature">
              <CheckCircle2 size={16} />
              Field-level confidence scores
            </div>

            <div className="ai-feature">
              <CheckCircle2 size={16} />
              Human verification
            </div>

            <div className="ai-feature">
              <CheckCircle2 size={16} />
              Medication safety review
            </div>
          </div>

        </aside>
      </div>

      {result && (
        <section className="panel extraction-result">
          <div className="upload-section-title">
            <div>
              <h3>Extraction response</h3>
              <p>Preliminary information returned by the backend.</p>
            </div>
            <span className="small-tag">REVIEW REQUIRED</span>
          </div>

          <pre>{JSON.stringify(result, null, 2)}</pre>

          <p className="result-warning">
            Do not follow extracted medication instructions until
            they have been checked against the original discharge
            document and confirmed by a qualified clinician.
          </p>
        </section>
      )}

    </div>
  );
}
