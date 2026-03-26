import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";

export default function CalendarView({ data, onDateClick, onEventClick }) {
	const events = data.map((item, index) => ({
		id: item._id || `${item.date || item.createdAt}-${index}`,
		title: item.name || item.title || item.customerName || "Sans titre",
		date: (item.date || item.createdAt || "").slice(0, 10),
		extendedProps: {
			item,
		},
	}));

	return (
		<div className="calendar-view">
			<FullCalendar
				plugins={[dayGridPlugin, interactionPlugin]}
				initialView="dayGridMonth"
				events={events}
				height="auto"
				dateClick={onDateClick}
				eventClick={(info) =>
					onEventClick(info.event.extendedProps.item)
				}
			/>
		</div>
	);
}
