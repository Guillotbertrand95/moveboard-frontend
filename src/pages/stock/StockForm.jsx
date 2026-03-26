import { useState } from "react";

export default function StockForm({ date, staffId, supplierList, onAdd }) {
  const [formData, setFormData] = useState({
    title: "",
    note: "",
    supplier: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim() || !date || !staffId) return;

    await onAdd({
      serviceDate: date,
      createdBy: staffId,
      title: formData.title,
      note: formData.note,
      supplier: formData.supplier || null,
    });

    setFormData({
      title: "",
      note: "",
      supplier: "",
    });
  };

  return (
    <form className="stock-form" onSubmit={handleSubmit}>
      <h3>Nouvelle commande</h3>

      <input
        type="text"
        placeholder="Titre de la commande"
        value={formData.title}
        onChange={(e) =>
          setFormData((prev) => ({ ...prev, title: e.target.value }))
        }
      />

      <textarea
        placeholder="Note / description"
        value={formData.note}
        onChange={(e) =>
          setFormData((prev) => ({ ...prev, note: e.target.value }))
        }
      />

      <select
        value={formData.supplier}
        onChange={(e) =>
          setFormData((prev) => ({ ...prev, supplier: e.target.value }))
        }
      >
        <option value="">-- choisir un fournisseur --</option>
        {supplierList.map((s) => (
          <option key={s._id} value={s._id}>
            {s.name}
          </option>
        ))}
      </select>

      <button type="submit">Ajouter</button>
    </form>
  );
}