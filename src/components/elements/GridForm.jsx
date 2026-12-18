import { useState } from 'react'

/** Contact form. Submissions are kept client-side; wire `onSubmit` to your backend or email service. */
export default function GridForm({ element: e }) {
  const [values, setValues] = useState({})
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const fields = e.settings.schema

  const submit = (ev) => {
    ev.preventDefault()
    const errs = {}
    fields.forEach((f) => {
      if (f.validation?.some((v) => v[0] === 'required') && !values[f.name]?.trim()) {
        errs[f.name] = f['validation-messages']?.required || 'This field is required'
      }
    })
    setErrors(errs)
    if (Object.keys(errs).length === 0) setSent(true)
  }

  if (sent) {
    return (
      <div className="flex h-full items-center justify-center p-6 text-center font-grotesk text-lg" style={{ color: e.labelTextColor }}>
        {e.settings.successMessage}
      </div>
    )
  }

  const inputStyle = {
    background: e.inputFillColor,
    color: e.inputTextColor,
    border: `${e.inputBorderWidth}px solid ${e.inputBorderColor}`,
    borderRadius: e.inputBorderRadius,
  }

  return (
    <form onSubmit={submit} noValidate className="flex w-full flex-col gap-4" style={{ padding: e.formPadding }}>
      {fields.map((f) => {
        const Tag = f.tag === 'textarea' ? 'textarea' : 'input'
        return (
          <label key={f.id} className="flex flex-col gap-1 text-left" style={{ color: e.labelTextColor }}>
            <span className="text-[16px] leading-[1.4]" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>
              {f.inputLabel}
              {f.validation?.length ? '*' : ''}
            </span>
            <Tag
              name={f.name}
              placeholder={f.placeholder}
              value={values[f.name] || ''}
              onChange={(ev) => setValues({ ...values, [f.name]: ev.target.value })}
              className={`w-full px-4 font-grotesk text-[14px] outline-none transition-colors placeholder:text-[#727586] hover:!bg-[var(--fill-hover)] focus:!border-[#122018] ${
                Tag === 'textarea' ? 'h-24 resize-none py-3' : 'h-12'
              }`}
              style={{ ...inputStyle, '--fill-hover': e.inputFillColorHover }}
            />
            {errors[f.name] && <span className="text-[13px] text-[#fc5185]">{errors[f.name]}</span>}
          </label>
        )
      })}
      <div className="mt-2">
        <button
          type="submit"
          className="px-[26px] py-[14px] font-grotesk text-[14px] font-medium shadow-[0_4px_16px_rgba(0,0,0,0.12)] transition-all duration-200 hover:!bg-[#9c6f2f] hover:!text-white"
          style={{
            background: e.submitButtonBackgroundColor || '#c48b3b',
            color: e.submitButtonFontColor,
            borderRadius: e.submitButtonBorderRadius,
          }}
        >
          {e.submitButtonData?.content || 'Submit'}
        </button>
      </div>
    </form>
  )
}
