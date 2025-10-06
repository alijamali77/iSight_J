import { ErrorMessage, Field } from "formik";
import { useEffect, useMemo, useRef, useState } from "react";
import { formatedClasses } from "../../../app/utilities/styleFotmatter";
import Styles from "./selectOptions.module.css";

export default function SelectOption({
  label,
  placeHolder,
  options,
  name,
  errors,
  touched,
  handleChange,
  /** ✅ جدید: فقط وقتی true باشه، سرچ داخل دراپ‌داون فعال میشه */
  searchable = false,
  /** ✅ جدید: placeholder برای سرچ */
  searchPlaceholder = "جستجو...",
}) {
  const [open, setOpen] = useState(false);
  const [term, setTerm] = useState("");
  const dropdownRef = useRef();
  const inputRef = useRef();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // وقتی باز می‌شه، ورودی سرچ رو فوکوس کن (فقط اگر searchable=true)
  useEffect(() => {
    if (open && searchable) {
      setTerm(""); // هر بار باز شدن، سرچ ریست بشه
      // کمی تاخیر برای رندر
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [open, searchable]);

  const normalize = (s) => {
    if (s == null) return "";
    let out = String(s).toLowerCase().trim();
    // نرمال‌سازی حروف عربی/فارسی و حذف نیم‌فاصله
    out = out
      .replace(/ي/g, "ی")
      .replace(/ك/g, "ک")
      .replace(/\u200c/g, ""); // ZWNJ
    // تبدیل ارقام فارسی/عربی به انگلیسی
    const faNums = "۰۱۲۳۴۵۶۷۸۹";
    const arNums = "٠١٢٣٤٥٦٧٨٩";
    out = out.replace(/[۰-۹٠-٩]/g, (d) => {
      const iFa = faNums.indexOf(d);
      if (iFa > -1) return String(iFa);
      const iAr = arNums.indexOf(d);
      if (iAr > -1) return String(iAr);
      return d;
    });
    return out;
  };

  const filteredOptions = useMemo(() => {
    if (!searchable || !term) return options || [];
    const nterm = normalize(term);
    return (options || []).filter((opt) => normalize(opt.text).includes(nterm));
  }, [options, searchable, term]);

  return (
    <>
      <Field name={name}>
        {({ field, form }) => {
          const handleSelect = (value) => {
            form.setFieldValue(name, value);
            setOpen(false);
            if (handleChange) handleChange(value);
          };

          const selectedText =
            options?.find((opt) => opt.value === field.value)?.text ?? placeHolder;

          const toggleOpen = () => setOpen((p) => !p);

          return (
            <div
              className={formatedClasses(
                Styles,
                `select-container bg-ff rounded-3 ${open ? "open" : ""}`
              )}
              ref={dropdownRef}
            >
              {/* دکمه/هدِر انتخاب */}
              <div
                onClick={toggleOpen}
                className={formatedClasses(Styles, "select-container-btn")}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") toggleOpen();
                }}
              >
                <label
                  className={formatedClasses(
                    Styles,
                    "label-site-ID color-4 text-lg px-2"
                  )}
                >
                  {label}
                </label>

                <span className={`color-4 px-6 text-gray text-sm select-none`}>
                  {selectedText}
                </span>

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                >
                  <path
                    d="M16.6004 7.45703L11.1671 12.8904C10.5254 13.532 9.47539 13.532 8.83372 12.8904L3.40039 7.45703"
                    stroke="#18191B"
                    strokeWidth="1.5"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* لیست دراپ‌داون */}
              {open && (
                <div className={formatedClasses(Styles, `select-dropdown`)}>
                  {/* 🔎 این قسمت فقط اگر searchable فعال باشه نمایش داده میشه */}
                  {searchable && (
                    <div
                      className={formatedClasses(Styles, "select-search-wrap")}
                      onClick={(e) => e.stopPropagation()} // کلیک روی ورودی منوی اصلی رو نبنده
                    >
                      <input
                        ref={inputRef}
                        type="text"
                        className={formatedClasses(Styles, "select-search-input")}
                        placeholder={searchPlaceholder}
                        value={term}
                        onChange={(e) => setTerm(e.target.value)}
                      />
                    </div>
                  )}

                  <ul className={formatedClasses(Styles, `select-list pointer`)}>
                    {(filteredOptions || []).length > 0 ? (
                      filteredOptions.map((opt) => (
                        <li
                          key={opt.value}
                          className={formatedClasses(
                            Styles,
                            `select-item ${field.value === opt.value ? "bg-primary-50" : ""}`
                          )}
                          onClick={() => handleSelect(opt.value)}
                        >
                          {opt.text}
                        </li>
                      ))
                    ) : (
                      <li className={formatedClasses(Styles, `select-empty`)}>
                      Nothing found
                      </li>
                    )}
                  </ul>
                </div>
              )}
            </div>
          );
        }}
      </Field>

      {touched[name] && errors[name] && (
        <ErrorMessage name={name} component="p" className="text-red text-xs" />
      )}
    </>
  );
}
