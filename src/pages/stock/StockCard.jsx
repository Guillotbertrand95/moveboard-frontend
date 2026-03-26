export default function StockCard({ item, onDelete, onAdvanceStatus }) {
  const statusLabels = {
    pending: "En attente",
    ordered: "Commandée",
    received: "Reçue",
    cancelled: "Annulée",
  };

  return (
    <div className="stock-card">
      <h4>{item.title}</h4>
      <p>{item.note}</p>
      <p>Fournisseur : {item.supplier?.name || "Non renseigné"}</p>
      <p>
        Créé par : {item.createdBy?.firstname || item.createdBy?.username || ""}
      </p>
      <p>Statut : {statusLabels[item.status] || item.status}</p>

      <div className="stock-actions">
        <button onClick={() => onDelete(item._id)}>Supprimer</button>
        <button onClick={() => onAdvanceStatus(item)}>
          Avancer le statut
        </button>
      </div>
    </div>
  );
}