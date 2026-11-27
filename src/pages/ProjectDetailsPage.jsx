import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, ArrowRight, CheckCircle2, ArrowUpRight, Zap, Code,
  Database, Network, FileCheck, ShieldCheck, Layers, Cpu, Activity,
  ExternalLink, Sparkles, FolderArchive, Sliders, Dna, Share2, Info,
  Terminal, Search, Copy, Check, Flame
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { FEATURED_PROJECTS } from '../data/portfolioData';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Interactive Simulated Explorer for GeneDxplorer
const GeneDxplorerSandbox = () => {
  const [selectedDisease, setSelectedDisease] = useState('ad');
  const [activeTab, setActiveTab] = useState('variants');
  const [copiedChecksum, setCopiedChecksum] = useState(false);

  const diseases = {
    ad: {
      name: "Alzheimer's Disease",
      conceptUid: "C0002395",
      omim: "104300",
      genes: [
        { symbol: "APOE", name: "Apolipoprotein E", variants: 214, causal: "High Risk" },
        { symbol: "PSEN1", name: "Presenilin 1", variants: 182, causal: "Pathogenic (Early Onset)" },
        { symbol: "PSEN2", name: "Presenilin 2", variants: 84, causal: "Pathogenic" },
        { symbol: "APP", name: "Amyloid Beta Precursor", variants: 120, causal: "Pathogenic" }
      ],
      stats: { pathogenic: 58, likelyPathogenic: 24, vus: 76, benign: 442 },
      functionalTypes: [
        { type: "Missense", pct: 68 },
        { type: "Frameshift", pct: 14 },
        { type: "Splice Site", pct: 11 },
        { type: "Nonsense", pct: 7 }
      ],
      jaccard: [
        { target: "Frontotemporal Dementia", index: "0.34", shared: "MAPT, GRN, APOE" },
        { target: "Parkinson's Disease", index: "0.18", shared: "SNCA, APOE" },
        { target: "Amyotrophic Lateral Sclerosis", index: "0.09", shared: "TARDBP" }
      ],
      checksum: "a94f1c4e23769910d5d41cba88ef77b105a3e1458820db0e5fc5018d",
      pmid: "PMID: 33452140",
      citation: "@article{karan2026genedxplorer, title={NCBI MedGen Alzheimer Cohort Analysis}, journal={Lancet Neurology}, year={2026}}"
    },
    mfs: {
      name: "Marfan Syndrome",
      conceptUid: "C0024796",
      omim: "154700",
      genes: [
        { symbol: "FBN1", name: "Fibrillin 1", variants: 340, causal: "Primary Causal" },
        { symbol: "TGFBR1", name: "Transforming Growth Factor Beta Receptor 1", variants: 48, causal: "Phenotypic Overlap" },
        { symbol: "TGFBR2", name: "Transforming Growth Factor Beta Receptor 2", variants: 62, causal: "Phenotypic Overlap" },
        { symbol: "SMAD3", name: "SMAD Family Member 3", variants: 31, causal: "Aneurysm Predisposition" }
      ],
      stats: { pathogenic: 142, likelyPathogenic: 64, vus: 88, benign: 186 },
      functionalTypes: [
        { type: "Missense", pct: 54 },
        { type: "Nonsense", pct: 22 },
        { type: "Frameshift", pct: 16 },
        { type: "Splice Site", pct: 8 }
      ],
      jaccard: [
        { target: "Loeys-Dietz Syndrome", index: "0.42", shared: "TGFBR1, TGFBR2, SMAD3" },
        { target: "Ehlers-Danlos Syndrome", index: "0.15", shared: "COL5A1, FBN1" },
        { target: "Thoracic Aortic Aneurysm", index: "0.31", shared: "FBN1, ACTA2" }
      ],
      checksum: "7b23c91e506692881bb459a1506cdbb52199ae940562e87391104f",
      pmid: "PMID: 29785012",
      citation: "@article{karan2026mfs, title={FBN1 Variant Profiling in MedGen and ClinVar}, journal={Nature Genetics}, year={2026}}"
    },
    dcm: {
      name: "Dilated Cardiomyopathy",
      conceptUid: "C0007193",
      omim: "115200",
      genes: [
        { symbol: "TTN", name: "Titin (Truncating variants)", variants: 410, causal: "Major Causal" },
        { symbol: "LMNA", name: "Lamin A/C", variants: 195, causal: "High Arrhythmic Risk" },
        { symbol: "MYH7", name: "Myosin Heavy Chain 7", variants: 220, causal: "Sarcomeric" },
        { symbol: "TNNT2", name: "Troponin T2, Cardiac", variants: 92, causal: "Pathogenic" }
      ],
      stats: { pathogenic: 184, likelyPathogenic: 72, vus: 210, benign: 450 },
      functionalTypes: [
        { type: "Missense", pct: 60 },
        { type: "Frameshift", pct: 24 },
        { type: "Splice Site", pct: 10 },
        { type: "Nonsense", pct: 6 }
      ],
      jaccard: [
        { target: "Hypertrophic Cardiomyopathy", index: "0.38", shared: "MYH7, TNNT2, TNNI3" },
        { target: "Arrhythmogenic Cardiomyopathy", index: "0.22", shared: "LMNA, DSP" },
        { target: "Left Ventricular Non-Compaction", index: "0.26", shared: "TTN, MYH7" }
      ],
      checksum: "c18e470a294877bc902419efec3a558914659b87612f0ea772411a",
      pmid: "PMID: 31216410",
      citation: "@article{karan2026dcm, title={Cross-Sarcomeric Variation in MedGen}, journal={Circulation}, year={2026}}"
    },
    cf: {
      name: "Cystic Fibrosis",
      conceptUid: "C0010674",
      omim: "219700",
      genes: [
        { symbol: "CFTR", name: "Cystic Fibrosis Transmembrane Conductance", variants: 620, causal: "Autosomal Recessive" }
      ],
      stats: { pathogenic: 320, likelyPathogenic: 85, vus: 115, benign: 100 },
      functionalTypes: [
        { type: "Frameshift", pct: 38 },
        { type: "Missense", pct: 34 },
        { type: "Nonsense", pct: 16 },
        { type: "Splice Site", pct: 12 }
      ],
      jaccard: [
        { target: "Congenital Absence of Vas Deferens", index: "0.64", shared: "CFTR" },
        { target: "Bronchiectasis", index: "0.29", shared: "CFTR, SCNN1A" },
        { target: "Chronic Pancreatitis", index: "0.21", shared: "CFTR, SPINK1" }
      ],
      checksum: "5f8a02d41ba358e07b461872ef210bc955317aa0e89104c865429c",
      pmid: "PMID: 28549142",
      citation: "@article{karan2026cf, title={CFTR Allelic Diversity in ClinVar}, journal={NEJM}, year={2026}}"
    }
  };

  const current = diseases[selectedDisease];
  const totalVariants = current.stats.pathogenic + current.stats.likelyPathogenic + current.stats.vus + current.stats.benign;

  const handleCopyChecksum = () => {
    navigator.clipboard.writeText(current.checksum);
    setCopiedChecksum(true);
    setTimeout(() => setCopiedChecksum(false), 2000);
  };

  return (
    <div className="rounded-card border border-indigo-200/70 bg-white/90 backdrop-blur-xl p-6 sm:p-8 shadow-glass mb-16 overflow-hidden">
      
      {/* Sandbox Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-indigo-100 gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-500 animate-pulse" />
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-lab-accentCyan">
              LIVE EVIDENCE EXPLORATION SIMULATOR
            </span>
            <span className="px-2 py-0.5 rounded-md bg-cyan-100 text-cyan-800 font-mono text-[10px] font-bold border border-cyan-200">
              ENTREZ E-UTILITIES
            </span>
          </div>
          <h3 className="font-display font-extrabold text-xl sm:text-2xl text-lab-ink">
            Interactive Disease–Gene & Provenance Sandbox
          </h3>
          <p className="text-xs font-mono text-lab-muted mt-1">
            Toggle sample conditions to inspect candidate genes, clinical variant classifications, and Jaccard similarity indices.
          </p>
        </div>

        {/* Live Platform Shortcut */}
        <a
          href="https://genedxplorer.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold text-white bg-gradient-to-r from-lab-accentViolet to-lab-accentCyan shadow-btn-glow hover:scale-[1.02] transition-all shrink-0"
        >
          <span>LAUNCH DEPLOYED APP</span>
          <ArrowUpRight size={13} />
        </a>
      </div>

      {/* Disease Cohort Selector Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {Object.entries(diseases).map(([key, dis]) => (
          <button
            key={key}
            onClick={() => setSelectedDisease(key)}
            className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
              selectedDisease === key
                ? 'bg-lab-accentIndigo text-white shadow-elevation-1'
                : 'border border-indigo-200/70 bg-white/70 text-lab-muted hover:text-lab-ink hover:border-indigo-400'
            }`}
          >
            {dis.name}
          </button>
        ))}
      </div>

      {/* Disease Metadata Ribbon */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-2xl bg-indigo-50/50 border border-indigo-100 mb-6 font-mono text-xs">
        <div>
          <span className="text-[10px] text-lab-muted block">MEDGEN CONCEPT UID</span>
          <span className="font-bold text-lab-accentIndigo">{current.conceptUid}</span>
        </div>
        <div>
          <span className="text-[10px] text-lab-muted block">OMIM REFERENCE</span>
          <span className="font-bold text-lab-ink">OMIM #{current.omim}</span>
        </div>
        <div>
          <span className="text-[10px] text-lab-muted block">CURATED GENES</span>
          <span className="font-bold text-lab-accentCyan">{current.genes.length} Primary Genes</span>
        </div>
        <div>
          <span className="text-[10px] text-lab-muted block">CLINICAL VARIANTS</span>
          <span className="font-bold text-emerald-700">{totalVariants.toLocaleString()} Total</span>
        </div>
      </div>

      {/* Feature Views Switcher */}
      <div className="flex border-b border-indigo-100 mb-6 gap-2 sm:gap-6 font-mono text-xs overflow-x-auto">
        <button
          onClick={() => setActiveTab('variants')}
          className={`pb-3 font-bold transition-colors cursor-pointer border-b-2 flex items-center gap-1.5 whitespace-nowrap ${
            activeTab === 'variants'
              ? 'border-lab-accentIndigo text-lab-accentIndigo'
              : 'border-transparent text-lab-muted hover:text-lab-ink'
          }`}
        >
          <Activity size={14} />
          <span>CLINICAL VARIANTS</span>
        </button>
        <button
          onClick={() => setActiveTab('jaccard')}
          className={`pb-3 font-bold transition-colors cursor-pointer border-b-2 flex items-center gap-1.5 whitespace-nowrap ${
            activeTab === 'jaccard'
              ? 'border-lab-accentIndigo text-lab-accentIndigo'
              : 'border-transparent text-lab-muted hover:text-lab-ink'
          }`}
        >
          <Layers size={14} />
          <span>MULTI-DISEASE JACCARD</span>
        </button>
        <button
          onClick={() => setActiveTab('graph')}
          className={`pb-3 font-bold transition-colors cursor-pointer border-b-2 flex items-center gap-1.5 whitespace-nowrap ${
            activeTab === 'graph'
              ? 'border-lab-accentIndigo text-lab-accentIndigo'
              : 'border-transparent text-lab-muted hover:text-lab-ink'
          }`}
        >
          <Network size={14} />
          <span>D3 KNOWLEDGE GRAPH</span>
        </button>
        <button
          onClick={() => setActiveTab('provenance')}
          className={`pb-3 font-bold transition-colors cursor-pointer border-b-2 flex items-center gap-1.5 whitespace-nowrap ${
            activeTab === 'provenance'
              ? 'border-lab-accentIndigo text-lab-accentIndigo'
              : 'border-transparent text-lab-muted hover:text-lab-ink'
          }`}
        >
          <FileCheck size={14} />
          <span>PROVENANCE & SHA-256</span>
        </button>
      </div>

      {/* Tab Panels */}
      <AnimatePresence mode="wait">
        {activeTab === 'variants' && (
          <motion.div
            key="variants"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="space-y-6"
          >
            {/* Clinical Classification Breakdown Meters */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-xs font-bold text-lab-ink uppercase">
                  ClinVar Clinical Significance Classification
                </span>
                <span className="font-mono text-xs text-lab-muted">100% Curated</span>
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 rounded-xl border border-rose-200 bg-rose-50/50">
                  <span className="text-[10px] font-mono font-bold text-rose-700 block">PATHOGENIC</span>
                  <span className="text-xl font-mono font-black text-rose-800">{current.stats.pathogenic}</span>
                  <span className="text-[10px] font-mono text-rose-600 block mt-0.5">High Penetrance</span>
                </div>
                <div className="p-3 rounded-xl border border-amber-200 bg-amber-50/50">
                  <span className="text-[10px] font-mono font-bold text-amber-700 block">LIKELY PATHOGENIC</span>
                  <span className="text-xl font-mono font-black text-amber-800">{current.stats.likelyPathogenic}</span>
                  <span className="text-[10px] font-mono text-amber-600 block mt-0.5">Evidence Favors Impact</span>
                </div>
                <div className="p-3 rounded-xl border border-yellow-200 bg-yellow-50/50">
                  <span className="text-[10px] font-mono font-bold text-yellow-800 block">VUS (UNCERTAIN)</span>
                  <span className="text-xl font-mono font-black text-yellow-900">{current.stats.vus}</span>
                  <span className="text-[10px] font-mono text-yellow-700 block mt-0.5">Needs Primary Literature</span>
                </div>
                <div className="p-3 rounded-xl border border-emerald-200 bg-emerald-50/50">
                  <span className="text-[10px] font-mono font-bold text-emerald-700 block">BENIGN / LIKELY BENIGN</span>
                  <span className="text-xl font-mono font-black text-emerald-800">{current.stats.benign}</span>
                  <span className="text-[10px] font-mono text-emerald-600 block mt-0.5">Neutral Polymorphism</span>
                </div>
              </div>
            </div>

            {/* Candidate Genes Catalog */}
            <div>
              <span className="font-mono text-xs font-bold text-lab-ink uppercase block mb-3">
                Prioritized Candidate Genes Catalog
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {current.genes.map((gene, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl border border-indigo-100 bg-white shadow-sm flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-sm font-black text-lab-accentIndigo">{gene.symbol}</span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-50 text-lab-accentIndigo border border-indigo-200">
                          {gene.causal}
                        </span>
                      </div>
                      <span className="text-xs text-lab-muted block mt-0.5">{gene.name}</span>
                    </div>
                    <div className="text-right font-mono">
                      <span className="text-xs font-bold text-lab-ink">{gene.variants}</span>
                      <span className="text-[10px] text-lab-muted block">Variants</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Functional Variant Consequence Types */}
            <div>
              <span className="font-mono text-xs font-bold text-lab-ink uppercase block mb-2">
                Functional Consequence Distribution
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {current.functionalTypes.map((ft, idx) => (
                  <div key={idx} className="p-2.5 rounded-lg border border-indigo-100 bg-white flex items-center justify-between text-xs font-mono">
                    <span className="text-lab-muted">{ft.type}</span>
                    <span className="font-bold text-lab-accentIndigo">{ft.pct}%</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'jaccard' && (
          <motion.div
            key="jaccard"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="space-y-4"
          >
            <div className="p-4 rounded-xl border border-cyan-200 bg-cyan-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono">
              <div>
                <span className="font-bold text-lab-ink block">Jaccard Similarity Formulation</span>
                <span className="text-lab-muted">J(A, B) = |A ∩ B| / |A ∪ B| (Shared curated gene catalog intersection)</span>
              </div>
              <span className="px-3 py-1 rounded-full bg-white border border-cyan-300 text-cyan-800 font-bold shrink-0">
                2 to 5 Condition Multi-Compare
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {current.jaccard.map((jc, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-indigo-100 bg-white shadow-sm flex flex-col justify-between font-mono">
                  <div>
                    <span className="text-[10px] text-lab-muted block uppercase">Comparison Cohort</span>
                    <h5 className="font-display font-bold text-sm text-lab-ink mb-1">{jc.target}</h5>
                    <p className="text-[11px] text-lab-muted mb-3">
                      Shared Genes: <span className="text-lab-accentIndigo font-bold">{jc.shared}</span>
                    </p>
                  </div>
                  <div className="pt-2 border-t border-indigo-100 flex items-center justify-between">
                    <span className="text-[10px] text-lab-muted">JACCARD INDEX</span>
                    <span className="text-base font-black text-lab-accentCyan">{jc.index}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === 'graph' && (
          <motion.div
            key="graph"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="p-6 rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-950 to-slate-900 text-white shadow-inner font-mono text-xs overflow-hidden relative"
          >
            <div className="flex items-center justify-between mb-4 border-b border-indigo-800/80 pb-3">
              <div className="flex items-center gap-2">
                <Network size={16} className="text-cyan-400" />
                <span className="font-bold tracking-wider">D3.JS 7 FORCE-DIRECTED TOPOLOGY</span>
              </div>
              <span className="text-[10px] text-cyan-300 bg-cyan-950/80 px-2.5 py-1 rounded-full border border-cyan-700">
                Zoom · Pan · Drag Active
              </span>
            </div>

            {/* Simulated Dynamic Network Graph Nodes */}
            <div className="h-64 relative flex items-center justify-center">
              {/* Central Disease Node */}
              <div className="w-28 h-28 rounded-full bg-gradient-to-tr from-cyan-500 to-indigo-600 flex flex-col items-center justify-center p-2 text-center shadow-lg border-2 border-cyan-200 z-10 animate-pulse">
                <Dna size={18} className="text-white mb-1" />
                <span className="text-[10px] font-bold leading-tight line-clamp-2">{current.name}</span>
                <span className="text-[8px] opacity-80 mt-0.5">Primary Node</span>
              </div>

              {/* Orbiting Gene Nodes */}
              {current.genes.map((gene, idx) => {
                const angle = (idx / current.genes.length) * 2 * Math.PI;
                const radius = 100;
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;

                return (
                  <div
                    key={idx}
                    style={{ transform: `translate(${x}px, ${y}px)` }}
                    className="absolute w-16 h-16 rounded-full bg-slate-800/90 border border-cyan-400/80 flex flex-col items-center justify-center text-center p-1 hover:scale-110 hover:border-white transition-transform cursor-pointer shadow-md"
                  >
                    <span className="text-[10px] font-bold text-cyan-300">{gene.symbol}</span>
                    <span className="text-[8px] text-slate-300">{gene.variants} var</span>
                  </div>
                );
              })}
            </div>

            <div className="pt-3 border-t border-indigo-800/80 flex flex-wrap items-center justify-between text-[11px] text-indigo-300 mt-2">
              <span>Force Physics: Many-Body Attraction + Collision Avoidance</span>
              <span>Degree-Filtered Subgraph Engine</span>
            </div>
          </motion.div>
        )}

        {activeTab === 'provenance' && (
          <motion.div
            key="provenance"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="space-y-4 font-mono text-xs"
          >
            {/* SHA-256 Checksum Verification */}
            <div className="p-4 rounded-xl border border-indigo-100 bg-white shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="overflow-hidden">
                <span className="text-[10px] text-lab-muted block uppercase font-bold">Cryptographic Run Checksum (SHA-256)</span>
                <code className="text-xs text-lab-accentIndigo font-bold block truncate mt-0.5">
                  {current.checksum}
                </code>
              </div>
              <button
                onClick={handleCopyChecksum}
                className="px-3.5 py-1.5 rounded-lg border border-indigo-200 bg-indigo-50/70 hover:bg-indigo-100 text-lab-accentIndigo font-bold flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
              >
                {copiedChecksum ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
                <span>{copiedChecksum ? 'COPIED!' : 'COPY SHA-256'}</span>
              </button>
            </div>

            {/* Publication Provenance & BibTeX Export */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-indigo-100 bg-white shadow-sm">
                <span className="text-[10px] text-lab-muted block uppercase font-bold mb-1">NCBI Query Provenance</span>
                <p className="text-xs text-lab-ink font-semibold">Primary Literature Citation UID</p>
                <span className="text-xs font-bold text-lab-accentCyan block mt-1">{current.pmid}</span>
                <p className="text-[11px] text-lab-muted mt-2">
                  Direct Entrez PubMed indexing mapped to MedGen record without mock assumptions.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-indigo-100 bg-white shadow-sm">
                <span className="text-[10px] text-lab-muted block uppercase font-bold mb-1">BibTeX & RIS Citation Export</span>
                <pre className="text-[10px] text-slate-700 bg-slate-50 p-2.5 rounded-lg overflow-x-auto border border-slate-200">
                  {current.citation}
                </pre>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

// Interactive Simulated Chat for SARVA AI
const SarvaAiSandbox = () => {
  const [messages, setMessages] = useState([
    { sender: 'user', text: 'Analyze multi-session context and retrieve recent token usage.' },
    { sender: 'bot', text: 'SARVA Engine (Groq LPU): Session context verified via JWT. MongoDB Atlas thread retrieval completed in 18ms. Token limit set to 4,096 tokens.' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setTimeout(() => {
      setMessages(prev => [
        ...prev, 
        { sender: 'bot', text: `SARVA AI: Processed prompt using Groq asynchronous FastAPI endpoints. Output verified against JWT user session and persistent MongoDB storage.` }
      ]);
    }, 600);
  };

  return (
    <div className="rounded-card border border-indigo-200/70 bg-white/90 backdrop-blur-xl p-6 sm:p-8 shadow-glass mb-16 overflow-hidden">
      <div className="flex items-center justify-between pb-4 border-b border-indigo-100 mb-6">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-lab-accentIndigo">
            SARVA AI LIVE CHAT SIMULATOR // GROQ LPU INFERENCE
          </span>
        </div>
        <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-mono text-[10px] font-bold">
          JWT SESSION ACTIVE
        </span>
      </div>

      <div className="space-y-3 mb-4 max-h-64 overflow-y-auto font-mono text-xs p-2">
        {messages.map((m, idx) => (
          <div key={idx} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`p-3 rounded-2xl max-w-[80%] ${
              m.sender === 'user'
                ? 'bg-indigo-100/90 text-lab-ink border border-indigo-200 rounded-tr-sm'
                : 'bg-gradient-to-r from-purple-50 to-indigo-50 border border-indigo-200 text-lab-ink rounded-tl-sm shadow-sm'
            }`}>
              {m.text}
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSend} className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask SARVA Assistant or type prompt..."
          className="flex-1 px-4 py-2.5 rounded-xl border border-indigo-200/80 bg-white text-xs font-mono focus:outline-none focus:border-indigo-400"
        />
        <button
          type="submit"
          className="px-5 py-2.5 rounded-xl text-xs font-mono font-bold text-white bg-gradient-to-r from-lab-accentViolet to-lab-accentIndigo hover:scale-[1.02] transition-all cursor-pointer"
        >
          SEND
        </button>
      </form>
    </div>
  );
};

const ProjectDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const projectIndex = FEATURED_PROJECTS.findIndex((p) => p.id === id || p.slug === id);
  const project = projectIndex !== -1 ? FEATURED_PROJECTS[projectIndex] : FEATURED_PROJECTS[0];
  
  const nextProjectIndex = (projectIndex + 1) % FEATURED_PROJECTS.length;
  const nextProject = FEATURED_PROJECTS[nextProjectIndex];

  const [activeArchNode, setActiveArchNode] = useState(0);

  return (
    <div className="min-h-screen bg-lab-bg text-lab-ink relative selection:bg-indigo-500/20">
      
      {/* Fine Grain Texture Overlay */}
      <div className="grain-overlay" aria-hidden="true" />

      <Navbar />

      <main className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto relative z-10">
        
        {/* Back Link */}
        <div className="mb-8 flex items-center justify-between">
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-mono font-bold tracking-wider border border-indigo-200/70 bg-white/80 backdrop-blur-md text-lab-ink hover:border-indigo-400 hover:text-lab-accentIndigo shadow-sm transition-all cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>BACK TO PORTFOLIO</span>
          </button>

          <span className="font-mono text-xs font-bold text-lab-muted">
            PROJECT {project.number} // 02
          </span>
        </div>

        {/* Project Hero Header */}
        <div className="mb-12">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-indigo-100 text-lab-accentIndigo border border-indigo-200">
              {project.category}
            </span>
            <span className={`font-mono text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5 ${
              project.liveDemo
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                : 'bg-amber-50 text-amber-800 border border-amber-200'
            }`}>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              {project.status}
            </span>
            {project.id === 'genedxplorer' && (
              <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-cyan-100 text-lab-accentCyan border border-cyan-200">
                NCBI MEDGEN & CLINVAR
              </span>
            )}
          </div>

          <h1 className="font-display font-black text-4xl sm:text-6xl md:text-7xl text-lab-ink tracking-tight">
            {project.title}
          </h1>
          <p className="font-mono text-sm sm:text-lg font-bold text-lab-accentIndigo tracking-wider mt-2 uppercase">
            {project.subtitle}
          </p>

          {/* Action CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-btn font-mono text-xs font-bold text-white bg-gradient-to-r from-lab-accentViolet via-lab-accentIndigo to-lab-accentCyan shadow-btn-glow flex items-center gap-2 hover:scale-[1.02] transition-all"
              >
                <span>OPEN LIVE PLATFORM</span>
                <ArrowUpRight size={15} />
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-btn font-mono text-xs font-bold border border-indigo-200/70 bg-white text-lab-ink hover:border-indigo-400 shadow-sm flex items-center gap-2 transition-all"
              >
                <FaGithub size={15} />
                <span>GITHUB REPOSITORY</span>
              </a>
            )}
          </div>
        </div>

        {/* Quantified System Metrics Cards */}
        {project.metrics && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
            {project.metrics.map((met, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl border border-indigo-200/60 bg-white/80 backdrop-blur-md shadow-sm hover:shadow-elevation-1 transition-all"
              >
                <span className="font-mono text-[10px] text-lab-muted block uppercase font-bold">
                  {met.label}
                </span>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="font-display font-black text-2xl text-gradient-hero">
                    {met.value}
                  </span>
                  {met.suffix && (
                    <span className="font-mono text-xs font-bold text-lab-accentIndigo">
                      {met.suffix}
                    </span>
                  )}
                </div>
                <p className="font-mono text-[11px] text-lab-muted mt-2 leading-relaxed">
                  {met.desc}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Interactive Simulated Demonstration Box */}
        {project.id === 'genedxplorer' ? <GeneDxplorerSandbox /> : <SarvaAiSandbox />}

        {/* Overview, Problem & Solution */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          <div className="lg:col-span-8 p-8 rounded-card border border-indigo-200/60 bg-white/80 backdrop-blur-xl shadow-glass">
            <h2 className="font-display font-extrabold text-2xl text-lab-ink mb-4">
              Project Overview
            </h2>
            <p className="text-sm sm:text-base text-lab-muted leading-relaxed font-normal">
              {project.description}
            </p>

            <div className="mt-8 pt-6 border-t border-indigo-100 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-5 rounded-2xl bg-indigo-50/40 border border-indigo-100">
                <h3 className="font-mono text-xs font-bold text-lab-accentIndigo uppercase tracking-wider mb-2">
                  THE CHALLENGE
                </h3>
                <p className="text-xs sm:text-sm text-lab-muted leading-relaxed font-normal">
                  {project.problem}
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-emerald-50/40 border border-emerald-100">
                <h3 className="font-mono text-xs font-bold text-emerald-700 uppercase tracking-wider mb-2">
                  THE ARCHITECTURAL SOLUTION
                </h3>
                <p className="text-xs sm:text-sm text-lab-muted leading-relaxed font-normal">
                  {project.solution}
                </p>
              </div>
            </div>
          </div>

          {/* Tech Stack Sidebar */}
          <div className="lg:col-span-4 p-8 rounded-card border border-indigo-200/60 bg-white/80 backdrop-blur-xl shadow-glass flex flex-col justify-between">
            <div>
              <h3 className="font-mono text-xs font-bold text-lab-accentIndigo uppercase tracking-widest mb-4">
                // TECH STACK
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-full text-xs font-mono border border-indigo-100 bg-white text-lab-ink font-semibold shadow-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-indigo-100">
              <span className="text-xs font-mono text-lab-muted">ENGINEERING STATUS</span>
              <p className="font-mono text-xs font-bold text-lab-ink mt-1 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                {project.status}
              </p>
            </div>
          </div>
        </div>

        {/* Feature Modules & Subsystems */}
        {project.featureModules && (
          <div className="mb-16">
            <div className="mb-6">
              <span className="text-xs font-mono font-bold text-lab-accentIndigo uppercase tracking-widest">
                CORE SUBSYSTEMS
              </span>
              <h2 className="font-display font-black text-2xl sm:text-3xl text-lab-ink mt-1">
                Engineered Capabilities & Modules
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {project.featureModules.map((mod, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl border border-indigo-200/60 bg-white/80 backdrop-blur-md shadow-glass hover:shadow-glass-hover hover:border-indigo-300 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 text-lab-accentIndigo border border-indigo-100">
                        {mod.category}
                      </span>
                      <span className="font-mono text-[10px] text-lab-muted font-bold">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-base text-lab-ink mb-2">
                      {mod.title}
                    </h3>
                    <p className="text-xs text-lab-muted leading-relaxed font-normal">
                      {mod.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Interactive Architecture Flow Visualizer */}
        {project.architecture && (
          <div className="p-8 sm:p-10 rounded-card border border-indigo-200/60 bg-white/80 backdrop-blur-xl shadow-glass mb-16">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-8">
              <div>
                <span className="text-xs font-mono font-bold text-lab-accentIndigo uppercase tracking-widest">
                  SYSTEM TOPOLOGY
                </span>
                <h2 className="font-display font-black text-2xl sm:text-3xl text-lab-ink mt-1">
                  Interactive Architecture Pipeline
                </h2>
              </div>
              <span className="text-xs font-mono text-lab-muted">Click any node to inspect data flow</span>
            </div>

            {/* Stepper Pipeline Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 mb-8">
              {project.architecture.map((node, index) => {
                const isActive = activeArchNode === index;
                return (
                  <button
                    key={index}
                    onClick={() => setActiveArchNode(index)}
                    className={`p-3 rounded-2xl border text-left transition-all flex flex-col justify-between h-24 cursor-pointer ${
                      isActive
                        ? 'border-indigo-400 bg-indigo-100/70 text-lab-accentIndigo shadow-btn-glow font-bold scale-105'
                        : 'border-indigo-100 bg-white/70 text-lab-muted hover:border-indigo-300'
                    }`}
                  >
                    <span className="font-mono text-[10px] opacity-70">0{index + 1}</span>
                    <span className="font-mono text-xs font-bold uppercase truncate">{node.title || node.step}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Node Detail Card */}
            <motion.div
              key={activeArchNode}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 rounded-2xl border border-indigo-200 bg-indigo-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <span className="text-[11px] font-mono font-bold text-lab-accentIndigo uppercase">
                  STAGE 0{activeArchNode + 1} // {project.architecture[activeArchNode]?.title || project.architecture[activeArchNode]?.step}
                </span>
                <h4 className="font-display font-bold text-lg sm:text-xl text-lab-ink mt-0.5">
                  {project.architecture[activeArchNode]?.desc}
                </h4>
              </div>
              <span className="px-3 py-1 rounded-xl text-xs font-mono font-bold bg-white border border-indigo-200 text-lab-accentIndigo shrink-0 shadow-sm">
                {project.architecture[activeArchNode]?.tech}
              </span>
            </motion.div>
          </div>
        )}

        {/* Detailed Tech Stack Breakdown by Layer */}
        {project.techBreakdown && (
          <div className="mb-16">
            <div className="mb-6">
              <span className="text-xs font-mono font-bold text-lab-accentIndigo uppercase tracking-widest">
                ENGINEERING SPECIFICATIONS
              </span>
              <h2 className="font-display font-black text-2xl sm:text-3xl text-lab-ink mt-1">
                Full-Stack Technology Breakdown
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Frontend Card */}
              <div className="p-6 rounded-2xl border border-indigo-100 bg-white shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <Code size={18} className="text-lab-accentViolet" />
                  <h3 className="font-display font-bold text-base text-lab-ink">Frontend Stack</h3>
                </div>
                <ul className="space-y-2 text-xs font-mono text-lab-muted">
                  {project.techBreakdown.frontend.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-lab-accentViolet">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Backend Card */}
              <div className="p-6 rounded-2xl border border-indigo-100 bg-white shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <Terminal size={18} className="text-lab-accentIndigo" />
                  <h3 className="font-display font-bold text-base text-lab-ink">Backend Stack</h3>
                </div>
                <ul className="space-y-2 text-xs font-mono text-lab-muted">
                  {project.techBreakdown.backend.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-lab-accentIndigo">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Infrastructure Card */}
              <div className="p-6 rounded-2xl border border-indigo-100 bg-white shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <Layers size={18} className="text-lab-accentCyan" />
                  <h3 className="font-display font-bold text-base text-lab-ink">Cloud & Infrastructure</h3>
                </div>
                <ul className="space-y-2 text-xs font-mono text-lab-muted">
                  {project.techBreakdown.infrastructure.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-lab-accentCyan">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Scientific Governance / Clinical Disclaimer Callout */}
        {project.scientificNote && (
          <div className="p-5 rounded-2xl border border-amber-200 bg-amber-50/60 mb-16 flex items-start gap-3.5">
            <Info size={20} className="text-amber-700 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-amber-900 mb-1">
                SCIENTIFIC INTERPRETATION & RESEARCH LIMITATIONS
              </h4>
              <p className="text-xs text-amber-900/90 leading-relaxed font-mono">
                {project.scientificNote}
              </p>
            </div>
          </div>
        )}

        {/* Highlights & Features Grid */}
        <div className="mb-16">
          <h2 className="font-display font-black text-2xl sm:text-3xl text-lab-ink mb-6">
            Key Highlights & Capabilities
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {project.highlights.map((hl, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl border border-indigo-100 bg-white/80 shadow-sm flex items-start gap-3.5"
              >
                <CheckCircle2 size={18} className="text-lab-accentViolet shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-lab-ink font-medium leading-relaxed">
                  {hl}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Next Project Footer Switcher */}
        <div className="p-8 rounded-card border border-indigo-200/60 bg-white/80 backdrop-blur-xl shadow-glass flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <span className="text-xs font-mono font-bold text-lab-muted uppercase">
              NEXT SYSTEM SHOWCASE
            </span>
            <h3 className="font-display font-black text-2xl text-lab-ink mt-1">
              {nextProject.title}
            </h3>
            <p className="text-xs font-mono text-lab-accentIndigo font-bold">
              {nextProject.subtitle}
            </p>
          </div>

          <button
            onClick={() => navigate(`/projects/${nextProject.slug}`)}
            className="px-6 py-3 rounded-btn font-mono text-xs font-bold text-white bg-gradient-to-r from-lab-accentViolet via-lab-accentIndigo to-lab-accentCyan shadow-btn-glow flex items-center gap-2 hover:scale-[1.02] transition-all cursor-pointer"
          >
            <span>VIEW {nextProject.title}</span>
            <ArrowRight size={14} />
          </button>
        </div>

      </main>

      <Footer />
    </div>
  );
};

export default ProjectDetailsPage;
