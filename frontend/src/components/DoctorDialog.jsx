import { Star, Stethoscope, Clock, CalendarPlus } from "lucide-react";
import { Dialog, DialogContent } from "./ui/dialog";

export const DoctorDialog = ({ doctor, open, onOpenChange, onBook }) => {
  if (!doctor) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md rounded-3xl border-border bg-sand p-0 overflow-hidden" data-testid="doctor-details-dialog">
        <div className="h-56 overflow-hidden">
          <img src={doctor.img} alt={doctor.name} className="w-full h-full object-cover object-top" />
        </div>
        <div className="p-7">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-serif text-2xl text-ink font-medium">{doctor.name}</h3>
              <p className="mt-1 flex items-center gap-2 text-[11px] uppercase tracking-widest2 text-forest font-semibold">
                <Stethoscope size={14} /> {doctor.specialty}
              </p>
            </div>
            <span className="flex items-center gap-1 bg-white border border-border rounded-full px-3 py-1 text-sm font-semibold text-ink shrink-0">
              <Star size={14} className="fill-taupe text-taupe" /> {doctor.rating}
            </span>
          </div>
          <p className="mt-3 flex items-center gap-2 text-sm text-slate"><Clock size={14} /> {doctor.exp}</p>
          <div className="mt-5">
            <div className="text-[11px] uppercase tracking-widest2 text-taupe">Bio</div>
            <p className="mt-1 text-slate leading-relaxed">{doctor.bio}</p>
          </div>
          <button
            onClick={() => { onOpenChange(false); onBook(); }}
            data-testid="doctor-details-book-button"
            className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-forest text-sand py-3.5 text-sm font-semibold tracking-wide hover:bg-forest-hover transition-all rounded-full"
          >
            <CalendarPlus size={16} /> Book Appointment
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
