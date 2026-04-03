import { useState, useRef, useEffect } from "react";

/* ─────────────────────────── STYLES ─────────────────────────── */
const G = {
  bg: "#0a0a0f",
  surface: "#111118",
  card: "#16161f",
  border: "#252535",
  borderHover: "#3a3a55",
  accent: "#7c6dfa",
  accentDim: "#4a3faa",
  accentGlow: "rgba(124,109,250,0.18)",
  green: "#3ecf8e",
  greenDim: "rgba(62,207,142,0.12)",
  text: "#f0f0fa",
  muted: "#8888a8",
  faint: "#3a3a52",
  danger: "#ff6b6b",
};

const font = "'DM Mono', 'Courier New', monospace";
const display = "'Syne', 'Arial Black', sans-serif";

const injectFonts = () => {
  if (document.getElementById("pcai-fonts")) return;
  const link = document.createElement("link");
  link.id = "pcai-fonts";
  link.rel = "stylesheet";
  link.href =
    "https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:ital,wght@0,300;0,400;0,500;1,300&display=swap";
  document.head.appendChild(link);
};
injectFonts();

/* ─────────────────────────── TINY ATOMS ─────────────────────── */
function Spinner({ size = 18, color = G.accent }) {
  return (
    <span
      style={{
        display: "inline-block",
        width: size,
        height: size,
        border: `2px solid ${color}33`,
        borderTop: `2px solid ${color}`,
        borderRadius: "50%",
        animation: "spin 0.7s linear infinite",
        flexShrink: 0,
      }}
    />
  );
}

function Tag({ children }) {
  return (
    <span
      style={{
        fontFamily: font,
        fontSize: 10,
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        color: G.accent,
        background: G.accentGlow,
        border: `1px solid ${G.accentDim}`,
        borderRadius: 4,
        padding: "2px 8px",
      }}
    >
      {children}
    </span>
  );
}

function SectionHeader({ step, title, sub }) {
  return (
    <div style={{ marginBottom: 32 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
        <span
          style={{
            fontFamily: font,
            fontSize: 11,
            color: G.accent,
            background: G.accentGlow,
            border: `1px solid ${G.accentDim}`,
            borderRadius: 4,
            padding: "3px 10px",
            letterSpacing: "0.1em",
          }}
        >
          {step}
        </span>
        <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg, ${G.border}, transparent)` }} />
      </div>
      <h2
        style={{
          fontFamily: display,
          fontSize: 26,
          fontWeight: 700,
          color: G.text,
          margin: 0,
          letterSpacing: "-0.02em",
          lineHeight: 1.2,
        }}
      >
        {title}
      </h2>
      {sub && (
        <p style={{ fontFamily: font, fontSize: 13, color: G.muted, margin: "6px 0 0", lineHeight: 1.6 }}>
          {sub}
        </p>
      )}
    </div>
  );
}

function Btn({ children, onClick, disabled, variant = "primary", icon, style: extra = {} }) {
  const base = {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    fontFamily: font,
    fontSize: 13,
    fontWeight: 500,
    letterSpacing: "0.04em",
    border: "none",
    borderRadius: 8,
    padding: "10px 20px",
    cursor: disabled ? "not-allowed" : "pointer",
    transition: "all 0.18s ease",
    opacity: disabled ? 0.45 : 1,
    ...extra,
  };
  const variants = {
    primary: {
      background: `linear-gradient(135deg, ${G.accent}, ${G.accentDim})`,
      color: "#fff",
      boxShadow: disabled ? "none" : `0 0 20px ${G.accentGlow}`,
    },
    secondary: {
      background: G.surface,
      color: G.muted,
      border: `1px solid ${G.border}`,
    },
    green: {
      background: G.greenDim,
      color: G.green,
      border: `1px solid ${G.green}44`,
    },
    ghost: {
      background: "transparent",
      color: G.muted,
      border: `1px solid ${G.border}`,
    },
  };
  return (
    <button style={{ ...base, ...variants[variant] }} onClick={onClick} disabled={disabled}>
      {icon && <span>{icon}</span>}
      {children}
    </button>
  );
}

function Card({ children, style: extra = {}, glow = false }) {
  return (
    <div
      style={{
        background: G.card,
        border: `1px solid ${G.border}`,
        borderRadius: 14,
        padding: 24,
        boxShadow: glow ? `0 0 40px ${G.accentGlow}` : "none",
        transition: "box-shadow 0.3s",
        ...extra,
      }}
    >
      {children}
    </div>
  );
}

function Label({ children }) {
  return (
    <label
      style={{
        display: "block",
        fontFamily: font,
        fontSize: 11,
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        color: G.muted,
        marginBottom: 8,
      }}
    >
      {children}
    </label>
  );
}

function StyledTextarea({ value, onChange, placeholder, rows = 5, readOnly }) {
  return (
    <textarea
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      rows={rows}
      readOnly={readOnly}
      style={{
        width: "100%",
        background: G.surface,
        border: `1px solid ${G.border}`,
        borderRadius: 10,
        color: readOnly ? G.muted : G.text,
        fontFamily: font,
        fontSize: 13,
        lineHeight: 1.7,
        padding: "14px 16px",
        resize: "vertical",
        outline: "none",
        boxSizing: "border-box",
        transition: "border 0.2s",
        cursor: readOnly ? "default" : "text",
      }}
      onFocus={(e) => {
        if (!readOnly) e.target.style.borderColor = G.accent;
      }}
      onBlur={(e) => {
        e.target.style.borderColor = G.border;
      }}
    />
  );
}

function CopyBtn({ text }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };
  return (
    <Btn variant="ghost" onClick={copy} icon="⎘" style={{ fontSize: 12, padding: "7px 14px" }}>
      {copied ? "Copied!" : "Copy"}
    </Btn>
  );
}

function StatusRow({ loading, label, color = G.accent }) {
  if (!loading) return null;
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        fontFamily: font,
        fontSize: 12,
        color,
        padding: "10px 14px",
        background: `${color}0d`,
        border: `1px solid ${color}22`,
        borderRadius: 8,
      }}
    >
      <Spinner size={14} color={color} />
      {label}
    </div>
  );
}

function ImageBox({ src, alt = "Result", label }) {
  return (
    <div>
      {label && <Label>{label}</Label>}
      <div
        style={{
          borderRadius: 12,
          overflow: "hidden",
          border: `1px solid ${G.border}`,
          background: G.surface,
          aspectRatio: "1/1",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {src ? (
          <img src={src} alt={alt} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        ) : (
          <span style={{ fontFamily: font, fontSize: 12, color: G.faint }}>No image yet</span>
        )}
      </div>
    </div>
  );
}

/* ─────────────────────── API HANDLERS ───────────────────────── */
async function handleEnhance(prompt) {
  const res = await fetch("http://localhost:5000/api/text/enhance", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt }),
  });

  if (!res.ok) throw new Error("Enhance API failed");
  const data = await res.json();
  return data.enhancedPrompt;
}


async function handleGenerate(enhancedPrompt, style) {
  const res = await fetch("http://localhost:5000/api/image/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ 
      prompt: style ? `${enhancedPrompt}, ${style} style` : enhancedPrompt
    }),
  });

  if (!res.ok) throw new Error("Generate API failed");
  const data = await res.json();
  return data.imageUrl;
}

async function handleAnalyze(file) {
  const formData = new FormData();
  formData.append("file", file); // ✅ FIXED

  const res = await fetch("http://localhost:5000/api/image/analyze", {
    method: "POST",
    body: formData,
  });

  if (!res.ok) throw new Error("Analyze API failed");
  const data = await res.json();
  return data.caption;
}

async function handleGenerateVariations(caption) {
  const res = await fetch("http://localhost:5000/api/image/variations", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ caption }),
  });

  if (!res.ok) throw new Error("Variations API failed");
  const data = await res.json();
  return data.images;
}

/* ─────────────────────── TEXT WORKFLOW ───────────────────────── */
const STYLES = ["Realistic", "Anime", "Cinematic", "Digital Art"];

function TextWorkflow() {
  const [prompt, setPrompt] = useState("");
  const [enhanced, setEnhanced] = useState("");
  const [style, setStyle] = useState("Realistic");
  const [image, setImage] = useState(null);
  const [loadingEnhance, setLoadingEnhance] = useState(false);
  const [loadingGenerate, setLoadingGenerate] = useState(false);
  const [step, setStep] = useState(0);

  const onEnhance = async () => {
    if (!prompt.trim()) return;
    setLoadingEnhance(true);
    setEnhanced("");
    setImage(null);
    setStep(0);
    try {
      const result = await handleEnhance(prompt);
      setEnhanced(result);
      setStep(1);
    } catch (err) {
      console.error(err);
      alert("Enhance API failed. Try again.");
    }
    setLoadingEnhance(false);
  };

  const onGenerate = async () => {
    if (!enhanced) return;
    setLoadingGenerate(true);
    try {
      const img = await handleGenerate(enhanced, style);
      setImage(img);
      setStep(2);
    } catch (err) {
      console.error(err);
      alert("Generate API failed. Try again.");
    }
    setLoadingGenerate(false);
  };

  return (
    <section>
      <SectionHeader
        step="01 / TEXT → IMAGE"
        title="Craft from Words"
        sub="Type a rough idea — let AI sharpen it into a vivid prompt, then render it."
      />

      {/* Input */}
      <Card style={{ marginBottom: 16 }}>
        <Label>Your Idea</Label>
        <StyledTextarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g. a samurai standing on a misty mountain at dusk..."
          rows={4}
        />
        <div style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 12 }}>
          <Btn onClick={onEnhance} disabled={!prompt.trim() || loadingEnhance} icon="✦">
            {loadingEnhance ? "Enhancing…" : "Enhance Prompt"}
          </Btn>
          {loadingEnhance && <Spinner size={16} />}
        </div>
      </Card>

      <StatusRow loading={loadingEnhance} label="Polishing your prompt with AI magic…" />

      {/* Enhanced prompt */}
      {enhanced && (
        <Card style={{ marginBottom: 16 }} glow>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Label>Enhanced Prompt</Label>
              <Tag>AI refined</Tag>
            </div>
            <CopyBtn text={enhanced} />
          </div>
          <StyledTextarea value={enhanced} rows={4} readOnly onChange={() => {}} />

          <div
            style={{
              marginTop: 20,
              paddingTop: 18,
              borderTop: `1px solid ${G.border}`,
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: 14,
            }}
          >
            <div>
              <Label>Style</Label>
              <select
                value={style}
                onChange={(e) => setStyle(e.target.value)}
                style={{
                  background: G.surface,
                  border: `1px solid ${G.border}`,
                  borderRadius: 8,
                  color: G.text,
                  fontFamily: font,
                  fontSize: 13,
                  padding: "9px 14px",
                  cursor: "pointer",
                  outline: "none",
                }}
              >
                {STYLES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div style={{ marginTop: 18 }}>
              <Btn variant="green" onClick={onGenerate} disabled={loadingGenerate || !enhanced} icon="⬡">
                {loadingGenerate ? "Generating…" : "Approve & Generate Image"}
              </Btn>
            </div>
            {loadingGenerate && <div style={{ marginTop: 18 }}><Spinner size={16} color={G.green} /></div>}
          </div>
        </Card>
      )}

      <StatusRow loading={loadingGenerate} label="Rendering your image…" color={G.green} />

      {/* Result image */}
      {image && (
        <Card glow style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Label>Generated Image</Label>
              <Tag>{style}</Tag>
            </div>
            <a
              href={image}
              download="promptcraft-image.jpg"
              style={{
                fontFamily: font,
                fontSize: 12,
                color: G.muted,
                textDecoration: "none",
                border: `1px solid ${G.border}`,
                borderRadius: 7,
                padding: "6px 14px",
              }}
            >
              ↓ Save
            </a>
          </div>
          <img
            src={image}
            alt="Generated"
            style={{ width: "100%", borderRadius: 10, border: `1px solid ${G.border}` }}
          />
        </Card>
      )}
    </section>
  );
}

/* ─────────────────────── IMAGE WORKFLOW ───────────────────────── */
function ImageWorkflow() {
  const fileRef = useRef(null);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [caption, setCaption] = useState("");
  const [variations, setVariations] = useState([]);
  const [loadingAnalyze, setLoadingAnalyze] = useState(false);
  const [loadingVariations, setLoadingVariations] = useState(false);
  const [dragging, setDragging] = useState(false);

  // Cleanup old object URLs
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const pickFile = (f) => {
    if (!f || !f.type.startsWith("image/")) return;
    if (preview) URL.revokeObjectURL(preview); // revoke old
    setFile(f);
    setPreview(URL.createObjectURL(f));
    setCaption("");
    setVariations([]);
  };

  const onFileDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    pickFile(e.dataTransfer.files[0]);
  };

  const onAnalyze = async () => {
    if (!file) return;
    setLoadingAnalyze(true);
    setCaption("");
    setVariations([]);
    try {
      const result = await handleAnalyze(file);
      setCaption(result);
    } catch (err) {
      console.error(err);
      alert("Analyze API failed. Try again.");
    }
    setLoadingAnalyze(false);
  };

  const onVariations = async () => {
    if (!caption) return;
    setLoadingVariations(true);
    try {
      const imgs = await handleGenerateVariations(caption);
      setVariations(imgs);
    } catch (err) {
      console.error(err);
      alert("Variations API failed. Try again.");
    }
    setLoadingVariations(false);
  };

  return (
    <section>
      <SectionHeader
        step="02 / IMAGE → VARIATIONS"
        title="Transform & Explore"
        sub="Upload an image, let AI caption it, and generate variations in style and mood."
      />

      <Card style={{ marginBottom: 16, textAlign: "center", cursor: "pointer" }}>
        <input
          type="file"
          accept="image/*"
          ref={fileRef}
          style={{ display: "none" }}
          onChange={(e) => pickFile(e.target.files[0])}
        />
        <div
          onClick={() => fileRef.current?.click()}
          onDrop={onFileDrop}
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={(e) => { e.preventDefault(); setDragging(false); }}
          style={{
            border: `2px dashed ${dragging ? G.accent : G.border}`,
            borderRadius: 12,
            padding: 40,
            background: dragging ? `${G.accentGlow}` : G.surface,
            transition: "all 0.2s",
          }}
        >
          {preview ? (
            <img
              src={preview}
              alt="Upload preview"
              style={{ maxWidth: "100%", borderRadius: 12 }}
            />
          ) : (
            <span style={{ fontFamily: font, color: G.muted, fontSize: 13 }}>
              Click or drag & drop an image here
            </span>
          )}
        </div>
        <div style={{ marginTop: 12 }}>
          <Btn onClick={onAnalyze} disabled={!file || loadingAnalyze}>
            {loadingAnalyze ? "Analyzing…" : "Caption & Analyze"}
          </Btn>
        </div>
      </Card>

      <StatusRow loading={loadingAnalyze} label="AI is describing your image…" />

      {caption && (
        <Card style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
            <Label>AI Caption</Label>
            <CopyBtn text={caption} />
          </div>
          <StyledTextarea value={caption} rows={3} readOnly />
          <div style={{ marginTop: 14 }}>
            <Btn onClick={onVariations} disabled={loadingVariations || !caption} icon="⬡">
              {loadingVariations ? "Generating Variations…" : "Generate Variations"}
            </Btn>
          </div>
        </Card>
      )}

      <StatusRow loading={loadingVariations} label="Generating variations…" />

      {variations.length > 0 && (
        <Card glow style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))", gap: 12 }}>
          {variations.map((v, i) => (
            <ImageBox key={i} src={v} label={`Variation ${i + 1}`} />
          ))}
        </Card>
      )}
    </section>
  );
}

/* ─────────────────────── APP ───────────────────────── */
export default function App() {
  return (
    <div style={{ minHeight: "100vh", padding: 32, background: G.bg, color: G.text, fontFamily: font }}>
     <div style={{ textAlign: "center", marginBottom: 40 }}>
  <h1
    style={{
      fontFamily: display,
      fontSize: 42,
      marginBottom: 10,
      letterSpacing: "-0.02em",
    }}
  >
    PromptCraft AI
  </h1>

  <p
    style={{
      fontFamily: font,
      fontSize: 14,
      color: G.muted,
    }}
  >
    Generate better prompts and AI images instantly
  </p>
</div>
      <TextWorkflow />
      <div style={{ height: 64 }} />
      <ImageWorkflow />
    </div>
  );
}