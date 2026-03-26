import { useState, useEffect } from "react";
import CalendarView from "./CalendarView";
import DashboardFilter from "./DashboardFilter";
import DashboardTable from "./DashboardTable";
import Modal from "./ModalOffice";
import "../../styles/OfficeDashboardPage.scss";

export default function OfficeDashboardPage() {
	const [mainFilter, setMainFilter] = useState("taches");
	const [sectionFilter, setSectionFilter] = useState("all");
	const [data, setData] = useState([]);

	const [modalOpen, setModalOpen] = useState(false);
	const [modalData, setModalData] = useState([]);
	const [modalDate, setModalDate] = useState(null);

	const [detailOpen, setDetailOpen] = useState(false);
	const [selectedItem, setSelectedItem] = useState(null);

	const token = localStorage.getItem("token");

	useEffect(() => {
		const fetchData = async () => {
			try {
				let endpoint;

				switch (mainFilter) {
					case "taches":
						endpoint = "/api/tasks";
						break;
					case "stock":
						endpoint = "/api/stock";
						break;
					case "menu":
						endpoint = "/api/menu";
						break;
					case "reservations":
						endpoint = "/api/reservations";
						break;
					default:
						endpoint = "/api/tasks";
				}

				const response = await fetch(
					`http://localhost:5000${endpoint}`,
					{
						headers: {
							Authorization: `Bearer ${token}`,
							"Content-Type": "application/json",
						},
					},
				);

				if (!response.ok) {
					console.error(
						"Erreur fetch :",
						response.status,
						response.statusText,
					);
					setData([]);
					return;
				}

				const json = await response.json();

				const filtered =
					sectionFilter === "all"
						? json
						: json.filter((item) => item.section === sectionFilter);

				setData(filtered);
			} catch (error) {
				console.error("Erreur de chargement :", error);
				setData([]);
			}
		};

		fetchData();
	}, [mainFilter, sectionFilter, token]);

	const getItemDate = (item) => {
		return (item.date || item.createdAt || "").slice(0, 10);
	};

	const handleDateClick = (info) => {
		const clickedDate = info.dateStr;
		setModalDate(clickedDate);

		const filteredByDate = data.filter(
			(item) => getItemDate(item) === clickedDate,
		);

		setModalData(filteredByDate);
		setModalOpen(true);
	};

	const handleEventClick = (item) => {
		setSelectedItem(item);
		setDetailOpen(true);
	};

	return (
		<div className="office-dashboard">
			<h1>Espace Office</h1>

			<DashboardFilter
				mainFilter={mainFilter}
				setMainFilter={setMainFilter}
				sectionFilter={sectionFilter}
				setSectionFilter={setSectionFilter}
			/>

			<CalendarView
				data={data}
				onDateClick={handleDateClick}
				onEventClick={handleEventClick}
			/>

			<DashboardTable data={data} filter={mainFilter} />

			<Modal open={modalOpen} onClose={() => setModalOpen(false)}>
				<h3>Données du {modalDate}</h3>

				{modalData.length === 0 ? (
					<p>Aucun élément pour cette date.</p>
				) : (
					<ul className="modal-list">
						{modalData.map((item, idx) => (
							<li
								key={item._id || idx}
								onClick={() => {
									setSelectedItem(item);
									setDetailOpen(true);
								}}
								style={{
									cursor: "pointer",
									marginBottom: "10px",
								}}
							>
								{mainFilter === "taches" &&
									`${item.title || item.name} (${item.status})`}
								{mainFilter === "stock" &&
									`${item.name} : ${item.quantity}`}
								{mainFilter === "menu" && `${item.title}`}
								{mainFilter === "reservations" &&
									`${item.customerName} (${item.guests} invités)`}
							</li>
						))}
					</ul>
				)}
			</Modal>

			<Modal open={detailOpen} onClose={() => setDetailOpen(false)}>
				<h3>Détail</h3>

				{selectedItem && (
					<div className="detail-card">
						{mainFilter === "taches" && (
							<>
								<p>
									<strong>Titre :</strong>{" "}
									{selectedItem.title || selectedItem.name}
								</p>
								<p>
									<strong>Statut :</strong>{" "}
									{selectedItem.status}
								</p>
								<p>
									<strong>Section :</strong>{" "}
									{selectedItem.section}
								</p>
								<p>
									<strong>Date :</strong>{" "}
									{selectedItem.date ||
										selectedItem.createdAt}
								</p>
							</>
						)}

						{mainFilter === "stock" && (
							<>
								<p>
									<strong>Nom :</strong> {selectedItem.name}
								</p>
								<p>
									<strong>Quantité :</strong>{" "}
									{selectedItem.quantity}
								</p>
								<p>
									<strong>Section :</strong>{" "}
									{selectedItem.section}
								</p>
								<p>
									<strong>Date :</strong>{" "}
									{selectedItem.date ||
										selectedItem.createdAt}
								</p>
							</>
						)}

						{mainFilter === "menu" && (
							<>
								<p>
									<strong>Titre :</strong>{" "}
									{selectedItem.title}
								</p>
								<p>
									<strong>Description :</strong>{" "}
									{selectedItem.description}
								</p>
								<p>
									<strong>Date :</strong>{" "}
									{selectedItem.date ||
										selectedItem.createdAt}
								</p>
							</>
						)}

						{mainFilter === "reservations" && (
							<>
								<p>
									<strong>Client :</strong>{" "}
									{selectedItem.customerName}
								</p>
								<p>
									<strong>Invités :</strong>{" "}
									{selectedItem.guests}
								</p>
								<p>
									<strong>Date :</strong>{" "}
									{selectedItem.date ||
										selectedItem.createdAt}
								</p>
							</>
						)}
					</div>
				)}
			</Modal>
		</div>
	);
}
