import { useState } from "react";

function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder = "",
}) {
  return (
    <div>
      <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">
        {label}
      </label>

      {type === "textarea" ? (
        <textarea
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          rows={4}
          placeholder={placeholder}
          className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm outline-none transition focus:border-cyan-400 focus:bg-white focus:ring-4 focus:ring-cyan-100"
        />
      ) : (
        <input
          type={type}
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none transition focus:border-cyan-400 focus:bg-white focus:ring-4 focus:ring-cyan-100"
        />
      )}
    </div>
  );
}

function ArrayField({ label, value, onChange }) {
  const items = Array.isArray(value) ? value : [];

  const updateItem = (index, newValue) => {
    const updated = [...items];
    updated[index] = newValue;
    onChange(updated);
  };

  const addItem = () => {
    onChange([...items, ""]);
  };

  const removeItem = (index) => {
    onChange(items.filter((_, i) => i !== index));
  };

  return (
    <div>
      <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">
        {label}
      </label>

      <div className="space-y-2">
        {items.map((item, index) => (
          <div
            key={index}
            className="flex gap-2"
          >
            <input
              value={item || ""}
              onChange={(e) =>
                updateItem(index, e.target.value)
              }
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none focus:border-cyan-400"
            />

            <button
              type="button"
              onClick={() => removeItem(index)}
              className="rounded-xl bg-rose-50 px-3 text-xs font-bold text-rose-600 hover:bg-rose-100"
            >
              Remove
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={addItem}
          className="rounded-xl border border-dashed border-slate-300 px-4 py-2 text-xs font-bold text-slate-500 hover:border-cyan-300 hover:bg-cyan-50 hover:text-cyan-700"
        >
          + Add item
        </button>
      </div>
    </div>
  );
}

export function ResumeEditor({ resume, onChange }) {
  const data = resume || {};

  const update = (field, value) => {
    onChange({
      ...data,
      [field]: value,
    });
  };

  return (
    <div className="space-y-7">

      <div>
        <h3 className="mb-4 text-sm font-black text-slate-900">
          Personal information
        </h3>

        <div className="grid gap-4 sm:grid-cols-2">

          <Field
            label="Name"
            value={data.name}
            onChange={(value) =>
              update("name", value)
            }
          />

          <Field
            label="Email"
            value={data.email}
            onChange={(value) =>
              update("email", value)
            }
          />

          <Field
            label="Phone"
            value={data.phone}
            onChange={(value) =>
              update("phone", value)
            }
          />

          <Field
            label="Location"
            value={data.location}
            onChange={(value) =>
              update("location", value)
            }
          />
        </div>
      </div>

      <Field
        label="Professional summary"
        type="textarea"
        value={data.summary}
        onChange={(value) =>
          update("summary", value)
        }
      />

      <ArrayField
        label="Skills"
        value={data.skills}
        onChange={(value) =>
          update("skills", value)
        }
      />

      <ArrayField
        label="Certifications"
        value={data.certifications}
        onChange={(value) =>
          update("certifications", value)
        }
      />

      <ArrayField
        label="Achievements"
        value={data.achievements}
        onChange={(value) =>
          update("achievements", value)
        }
      />

      <ArrayField
        label="Links"
        value={data.links}
        onChange={(value) =>
          update("links", value)
        }
      />

    </div>
  );
}

export function JobDescriptionEditor({
  job,
  onChange,
}) {
  const data = job || {};

  const update = (field, value) => {
    onChange({
      ...data,
      [field]: value,
    });
  };

  return (
    <div className="space-y-7">

      <div className="grid gap-4 sm:grid-cols-2">

        <Field
          label="Role title"
          value={data.title}
          onChange={(value) =>
            update("title", value)
          }
        />

        <Field
          label="Organization"
          value={data.company}
          onChange={(value) =>
            update("company", value)
          }
        />

        <Field
          label="Location"
          value={data.location}
          onChange={(value) =>
            update("location", value)
          }
        />

        <Field
          label="Experience required"
          value={data.experience_required}
          onChange={(value) =>
            update("experience_required", value)
          }
        />

        <Field
          label="Employment type"
          value={data.employment_type}
          onChange={(value) =>
            update("employment_type", value)
          }
        />

        <Field
          label="Work mode"
          value={data.work_mode}
          onChange={(value) =>
            update("work_mode", value)
          }
        />
      </div>

      <Field
        label="Role summary"
        type="textarea"
        value={data.summary}
        onChange={(value) =>
          update("summary", value)
        }
      />

      <ArrayField
        label="Required skills"
        value={data.required_skills}
        onChange={(value) =>
          update("required_skills", value)
        }
      />

      <ArrayField
        label="Preferred skills"
        value={data.preferred_skills}
        onChange={(value) =>
          update("preferred_skills", value)
        }
      />

      <ArrayField
        label="Responsibilities"
        value={data.responsibilities}
        onChange={(value) =>
          update("responsibilities", value)
        }
      />

      <ArrayField
        label="Required qualifications"
        value={data.required_qualifications}
        onChange={(value) =>
          update("required_qualifications", value)
        }
      />

      <ArrayField
        label="Preferred qualifications"
        value={data.preferred_qualifications}
        onChange={(value) =>
          update("preferred_qualifications", value)
        }
      />

      <ArrayField
        label="Education"
        value={data.education}
        onChange={(value) =>
          update("education", value)
        }
      />

      <ArrayField
        label="Soft skills"
        value={data.soft_skills}
        onChange={(value) =>
          update("soft_skills", value)
        }
      />

      <ArrayField
        label="Benefits"
        value={data.benefits}
        onChange={(value) =>
          update("benefits", value)
        }
      />

      <ArrayField
        label="Keywords"
        value={data.keywords}
        onChange={(value) =>
          update("keywords", value)
        }
      />

    </div>
  );
}