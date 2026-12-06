"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown, Search, ArrowUpRight, Layers, RadioTower, Store, Cpu, Globe, Sparkles, Code2, Cloud, Users, MoreHorizontal, type LucideIcon } from "lucide-react";
import { findInquirySolution, inquiryCategories, inquirySolutions } from "@/lib/inquiry-catalog";
import styles from "./SolutionSelector.module.css";

const categoryIcons: Record<string, LucideIcon> = {
  enterprise: Layers, telecom: RadioTower, sales: Store, iot: Cpu, digital: Globe,
  ai: Sparkles, others: MoreHorizontal, "service-software": Code2, "service-infrastructure": Cloud, "service-consulting": Users,
};

export default function SolutionSelector({ initialSolution, onSelectionChange }: {
  initialSolution?: string;
  onSelectionChange?: (label: string) => void;
}) {
  const initial = findInquirySolution(initialSolution);
  const [category, setCategory] = useState<string>(initial?.category ?? "");
  const [solution, setSolution] = useState(initial?.id ?? "");
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [highlighted, setHighlighted] = useState(0);
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const categoryButton = useRef<HTMLButtonElement>(null);
  const selected = inquirySolutions.find(item => item.id === solution);
  const options = inquirySolutions.filter(item => item.category === category && `${item.label} ${item.aliases.join(" ")}`.toLowerCase().includes(query.toLowerCase().trim()));

  useEffect(() => {
    input.current?.setCustomValidity(solution ? "" : "Please choose a product or service from the list.");
  }, [solution]);

  useEffect(() => {
    if (!open) return;
    const close = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  const choose = (value: string) => {
    const item = inquirySolutions.find(option => option.id === value);
    setSolution(value);
    setQuery("");
    setOpen(false);
    onSelectionChange?.(item?.label ?? "");
    input.current?.setCustomValidity("");
  };

  const selectedCategory = inquiryCategories.find(item => item.id === category);
  const ActiveIcon = categoryIcons[category] ?? Layers;
  const changeCategory = (value: string) => {
    setCategory(value);
    setQuery("");
    setHighlighted(0);
    if (value === "others") {
      setSolution("other-requirement");
      setOpen(false);
      onSelectionChange?.("Other / Custom Requirement");
      input.current?.setCustomValidity("");
      return;
    }
    setSolution("");
    setOpen(true);
    onSelectionChange?.("");
  };

  return <div className={`form-element ${styles.fields}`} ref={root} onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  }} onKeyDown={event => { if (event.key === "Escape") setOpen(false); }}>
    <div>
      <label id={`${id}-category-label`} htmlFor={`${id}-category-button`} className={styles.label}>Category <span>*</span></label>
      <button ref={categoryButton} id={`${id}-category-button`} type="button" className={`${styles.categoryTrigger} ${open ? styles.focused : ""}`}
        aria-labelledby={`${id}-category-label ${id}-category-value`} aria-expanded={open} aria-haspopup="dialog" aria-controls={`${id}-picker`}
        onClick={() => { setQuery(""); setOpen(!open); }} onKeyDown={event => {
          if (event.key === "ArrowDown") {
            event.preventDefault(); setOpen(true);
            requestAnimationFrame(() => root.current?.querySelector<HTMLButtonElement>("[data-category]")?.focus());
          }
        }}>
        <span className={styles.triggerIcon}><ActiveIcon size={17} /></span>
        <span id={`${id}-category-value`}>{selectedCategory?.label ?? "Select a category"}</span>
        <ChevronDown size={15} className={styles.chevron} aria-hidden="true" />
      </button>
      <select className={styles.validationSelect} name="inquiryCategory" required value={category} tabIndex={-1} aria-label="Selected category"
        onChange={event => changeCategory(event.target.value)} onInvalid={event => { event.preventDefault(); setOpen(true); categoryButton.current?.focus(); }}>
        <option value="">Select a category</option>
        {inquiryCategories.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}
      </select>
    </div>
    <div className={styles.solution}>
      <label htmlFor={`${id}-solution`} className={styles.label}>Product / Service <span>*</span></label>
      <div className={`${styles.control} ${open ? styles.focused : ""}`}>
        <input ref={input} id={`${id}-solution`} name="solutionLabel" role="combobox" required disabled={!category}
          autoComplete="off" aria-expanded={open} aria-controls={`${id}-picker`} aria-haspopup="dialog"
          aria-autocomplete="list"
          value={open ? query : selected?.label ?? ""}
          placeholder={category ? "Search or select a solution" : "Choose a category first"}
          onFocus={() => { setQuery(""); setHighlighted(0); setOpen(true); }}
          onClick={() => { if (!open) { setQuery(""); setOpen(true); } }}
          onChange={event => { setQuery(event.target.value); setSolution(""); setHighlighted(0); setOpen(true); onSelectionChange?.(""); }}
          onKeyDown={event => {
            if (event.key === "ArrowDown" || event.key === "ArrowUp") {
              event.preventDefault(); setOpen(true);
              const next = Math.max(0, Math.min(options.length - 1, highlighted + (event.key === "ArrowDown" ? 1 : -1)));
              setHighlighted(next);
              document.getElementById(`${id}-option-${next}`)?.scrollIntoView({ block: "nearest" });
            } else if (event.key === "Enter" && open) {
              event.preventDefault(); if (options[highlighted]) choose(options[highlighted].id);
            }
          }} />
        {open ? <Search size={16} aria-hidden="true" /> : <ChevronDown size={16} aria-hidden="true" />}
      </div>
      <input type="hidden" name="solution" value={solution} />
    </div>
    {open && <div id={`${id}-picker`} role="dialog" aria-label="Choose a category and solution" className={styles.picker}>
      <nav className={styles.categories} aria-label="Solution categories">
        {["Products & Solutions", "Services"].map(group => <div key={group}>
          <p className={styles.groupLabel}>{group}</p>
          {inquiryCategories.filter(item => item.group === group).map(item => {
            const CategoryIcon = categoryIcons[item.id];
            return <button key={item.id} type="button" data-category={item.id} aria-pressed={category === item.id}
              className={styles.categoryItem} onClick={() => changeCategory(item.id)}>
              <CategoryIcon size={16} aria-hidden="true" /><span>{item.label}</span><ChevronDown size={12} className={styles.categoryArrow} aria-hidden="true" />
            </button>;
          })}
        </div>)}
      </nav>
      <div className={styles.solutionsPane}>
        <div className={styles.paneHeading}><span className={styles.triggerIcon}><ActiveIcon size={19} /></span><div>
          <h3>{selectedCategory?.label ?? "Find your solution"}</h3>
          <p>{category ? "Choose a product or service below" : "Choose a category to view its solutions"}</p>
        </div></div>
        <div className={styles.searchBox}><Search size={15} aria-hidden="true" />
          <input aria-label="Search solutions" value={query} disabled={!category} placeholder="Search solutions…"
            onChange={event => { setQuery(event.target.value); setHighlighted(0); }}
            onKeyDown={event => {
              if (event.key === "ArrowDown") { event.preventDefault(); root.current?.querySelector<HTMLButtonElement>("[data-solution]")?.focus(); }
              if (event.key === "Enter" && options[0]) { event.preventDefault(); choose(options[0].id); }
            }} />
        </div>
        <div role="list" aria-label="Products and services" className={styles.options}>
          {category && options.length ? options.map((item, index) => <button type="button" id={`${id}-option-${index}`} key={item.id} data-solution={item.id}
            aria-pressed={solution === item.id} className={`${styles.option} ${highlighted === index ? styles.highlighted : ""}`}
            onMouseEnter={() => setHighlighted(index)} onClick={() => choose(item.id)}>
            <span className={styles.optionIcon}><ActiveIcon size={18} aria-hidden="true" /></span>
            <span className={styles.optionLabel}>{item.label}</span>
            {solution === item.id ? <Check size={15} aria-hidden="true" /> : <ArrowUpRight size={14} aria-hidden="true" />}
          </button>) : <p className={styles.empty}>{category ? "No matching solutions. Try another search." : "Select a category from the menu."}</p>}
        </div>
      </div>
    </div>}
  </div>;
}
