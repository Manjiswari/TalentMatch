import { useState } from "react";

function Field({ label, value, onChange, type = "text" }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-gray-700">
        {label}
      </label>

      {type === "textarea" ? (
        <textarea
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          rows={4}
          className="w-full rounded-lg border border-[#d9dfd8] bg-white p-3 text-sm outline-none focus:border-[#9fca4e] focus:ring-2 focus:ring-[#c8f36a]/40"
        />
      ) : (
        <input
          type="text"
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-lg border border-[#d9dfd8] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#9fca4e] focus:ring-2 focus:ring-[#c8f36a]/40"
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
      <label className="mb-2 block text-sm font-medium text-gray-700">
        {label}
      </label>

      <div className="space-y-2">
        {items.map((item, index) => (
          <div key={index} className="flex gap-2">
            <input
              type="text"
              value={item || ""}
              onChange={(e) =>
                updateItem(index, e.target.value)
              }
              className="flex-1 rounded-lg border border-[#d9dfd8] bg-white px-3 py-2 text-sm outline-none focus:border-[#9fca4e]"
            />

            <button
              type="button"
              onClick={() => removeItem(index)}
              className="rounded-lg bg-red-50 px-3 text-sm text-red-600 hover:bg-red-100"
            >
              Remove
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={addItem}
          className="rounded-lg border border-[#c9d3c8] px-3 py-2 text-sm font-semibold text-[#526e3e] hover:bg-[#edf3e7]"
        >
          + Add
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
    <div className="space-y-6">

      {/* Basic information */}
      <div>
        <h3 className="mb-4 text-base font-bold text-[#15222c]">
          Candidate Information
        </h3>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Name"
            value={data.name}
            onChange={(value) => update("name", value)}
          />

          <Field
            label="Email"
            value={data.email}
            onChange={(value) => update("email", value)}
          />

          <Field
            label="Phone"
            value={data.phone}
            onChange={(value) => update("phone", value)}
          />

          <Field
            label="Location"
            value={data.location}
            onChange={(value) => update("location", value)}
          />
        </div>
      </div>

      {/* Summary */}
      <Field
        label="Summary"
        type="textarea"
        value={data.summary}
        onChange={(value) => update("summary", value)}
      />

      {/* Skills */}
      <ArrayField
        label="Skills"
        value={data.skills}
        onChange={(value) => update("skills", value)}
      />

      {/* Education */}
      <ArrayField
        label="Education"
        value={data.education}
        onChange={(value) => update("education", value)}
      />

      {/* Experience */}
      <ArrayField
        label="Experience"
        value={data.experience}
        onChange={(value) => update("experience", value)}
      />

      {/* Projects */}
      <ArrayField
        label="Projects"
        value={data.projects}
        onChange={(value) => update("projects", value)}
      />

      {/* Certifications */}
      <ArrayField
        label="Certifications"
        value={data.certifications}
        onChange={(value) =>
          update("certifications", value)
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
    <div className="space-y-6">

      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Job Title"
          value={data.title}
          onChange={(value) => update("title", value)}
        />

        <Field
          label="Company"
          value={data.company}
          onChange={(value) => update("company", value)}
        />

        <Field
          label="Location"
          value={data.location}
          onChange={(value) =>
            update("location", value)
          }
        />

        <Field
          label="Experience"
          value={data.experience}
          onChange={(value) =>
            update("experience", value)
          }
        />
      </div>

      <Field
        label="Description"
        type="textarea"
        value={data.description}
        onChange={(value) =>
          update("description", value)
        }
      />

      <ArrayField
        label="Required Skills"
        value={data.required_skills}
        onChange={(value) =>
          update("required_skills", value)
        }
      />

      <ArrayField
        label="Preferred Skills"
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
        label="Qualifications"
        value={data.qualifications}
        onChange={(value) =>
          update("qualifications", value)
        }
      />
    </div>
  );
}