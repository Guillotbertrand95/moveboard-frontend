import { useEffect, useState } from "react";
import { fetchStock, addStock, updateStock, deleteStock } from "./StockService";
import StockForm from "./StockForm";
import StockCard from "./StockCard";

import "../../styles/StockManager.scss";

export default function StockManager({ date, staffId }) {
	const [stockItems, setStockItems] = useState([]);
	const [supplierList, setSupplierList] = useState([]);

	const loadStock = async () => {
		if (!staffId || !date) return;

		try {
			const data = await fetchStock({ date, staffId });
			setStockItems(data);
		} catch (err) {
			console.error(
				"Erreur chargement stock :",
				err.response?.data || err,
			);
		}
	};

	useEffect(() => {
		import("../../api/apiService").then(({ fetchSuppliers }) => {
			fetchSuppliers().then(setSupplierList);
		});
	}, []);

	useEffect(() => {
		loadStock();
	}, [date, staffId]);

	const handleAddStock = async (stockData) => {
		try {
			await addStock(stockData);
			loadStock();
		} catch (err) {
			console.error("Erreur ajout stock :", err.response?.data || err);
		}
	};

	const handleDeleteStock = async (id) => {
		try {
			await deleteStock(id);
			loadStock();
		} catch (err) {
			console.error(
				"Erreur suppression stock :",
				err.response?.data || err,
			);
		}
	};

	const getNextStatus = (currentStatus) => {
		const statusFlow = {
			pending: "ordered",
			ordered: "received",
			received: "pending",
			cancelled: "pending",
		};

		return statusFlow[currentStatus] || "pending";
	};

	const handleAdvanceStatus = async (item) => {
		try {
			await updateStock(item._id, {
				status: getNextStatus(item.status),
			});
			loadStock();
		} catch (err) {
			console.error(
				"Erreur mise à jour statut :",
				err.response?.data || err,
			);
		}
	};

	return (
		<div className="stock-manager">
			<StockForm
				date={date}
				staffId={staffId}
				supplierList={supplierList}
				onAdd={handleAddStock}
			/>

			<div className="stock-list">
				<h3>Commandes existantes</h3>

				{stockItems.length === 0 ? (
					<p>Aucune commande pour cette date et ce collaborateur.</p>
				) : (
					stockItems.map((item) => (
						<StockCard
							key={item._id}
							item={item}
							onDelete={handleDeleteStock}
							onAdvanceStatus={handleAdvanceStatus}
						/>
					))
				)}
			</div>
		</div>
	);
}
