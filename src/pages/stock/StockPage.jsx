import { useEffect, useState } from "react";
import StockManager from "./StockManager";
import ModalButton from "../../components/ModalButton";
import "../../styles/StockPage.scss";

export default function StockPage() {
	const [staffList, setStaffList] = useState([]);
	const [selectedStaff, setSelectedStaff] = useState("");
	const [selectedDate, setSelectedDate] = useState(
		new Date().toISOString().slice(0, 10),
	);
	const [showDatePicker, setShowDatePicker] = useState(false);
	const [showStaffPicker, setShowStaffPicker] = useState(false);

	useEffect(() => {
		import("../../api/apiService").then(({ fetchStaffMembers }) => {
			fetchStaffMembers().then(setStaffList);
		});
	}, []);

	return (
		<div className="stock-page">
			<div className="stock-intro">
				<h1>Gestion du stock</h1>
				<p>
					Sélectionne une date et un collaborateur pour consulter le
					stock.
				</p>
			</div>

			<div className="stock-filters">
				<ModalButton
					label={`📅 Date : ${selectedDate}`}
					onClick={() => setShowDatePicker((prev) => !prev)}
				/>

				<ModalButton
					label={`👤 Collaborateur : ${
						selectedStaff
							? staffList.find((s) => s._id === selectedStaff)
									?.firstname
							: "-- choisir --"
					}`}
					onClick={() => setShowStaffPicker((prev) => !prev)}
				/>
			</div>

			<div className="pickers-container">
				{showDatePicker && (
					<div className="picker">
						<input
							type="date"
							value={selectedDate}
							onChange={(e) => setSelectedDate(e.target.value)}
						/>
					</div>
				)}

				{showStaffPicker && (
					<div className="picker">
						<select
							value={selectedStaff}
							onChange={(e) => setSelectedStaff(e.target.value)}
						>
							<option value="">-- choisir --</option>
							{staffList.map((staff) => (
								<option key={staff._id} value={staff._id}>
									{staff.firstname} {staff.name} ({staff.role}
									)
								</option>
							))}
						</select>
					</div>
				)}
			</div>

			{selectedStaff && selectedDate && (
				<div className="stock-content">
					<StockManager staffId={selectedStaff} date={selectedDate} />
				</div>
			)}
		</div>
	);
}
