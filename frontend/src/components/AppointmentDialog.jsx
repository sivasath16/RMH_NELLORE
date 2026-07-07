import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Check, Loader2, ArrowRight } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { DEPARTMENTS, DOCTORS } from "../data";

const API = `${import.meta.env.VITE_BACKEND_URL}/api`;

const empty = {
  name: "", phone: "", email: "", department: "",
  doctor: "", preferred_date: "", preferred_time: "", message: "",
};

export const AppointmentDialog = ({ open, onOpenChange }) => {
  const [form, setForm] = useState(empty);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(null);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.department || !form.preferred_date) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setLoading(true);
    try {
      const payload = { ...form };
      if (!payload.email) delete payload.email;
      const { data } = await axios.post(`${API}/appointments`, payload);
      setDone(data.ref_id);
      toast.success("Appointment request received.");
    } catch {
      toast.error("Something went wrong. Please try again or call us.");
    } finally {
      setLoading(false);
    }
  };

  const close = (v) => {
    onOpenChange(v);
    if (!v) setTimeout(() => { setForm(empty); setDone(null); }, 200);
  };

  const inputCls = "bg-sand border-b border-taupe px-0 py-2.5 w-full focus:outline-none focus:border-forest transition-colors text-ink placeholder:text-slate/50 rounded-none";
  const labelCls = "block text-[11px] uppercase tracking-widest2 text-taupe mb-2";

  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent className="max-w-lg max-h-[92vh] overflow-y-auto rounded-none border-border bg-sand p-8" data-testid="appointment-dialog">
        {done ? (
          <div className="text-center py-8" data-testid="appointment-success">
            <span className="w-16 h-16 border border-forest text-forest grid place-items-center mx-auto rounded-full">
              <Check size={30} strokeWidth={1.5} />
            </span>
            <h3 className="mt-6 font-serif text-3xl text-ink font-medium">Request Confirmed</h3>
            <p className="mt-3 text-slate leading-relaxed">
              Thank you, {form.name.split(" ")[0]}. Our team will call you shortly to confirm your appointment.
            </p>
            <div className="mt-6 border-y border-border py-4">
              <p className="text-[11px] uppercase tracking-widest2 text-taupe">Reference</p>
              <p className="mt-1 font-serif text-2xl text-forest" data-testid="appointment-ref-id">{done}</p>
            </div>
            <button
              onClick={() => close(false)}
              data-testid="appointment-close-button"
              className="mt-6 bg-forest text-sand px-10 py-3.5 text-sm font-semibold tracking-wide hover:bg-forest-hover transition-all"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="font-serif text-3xl text-ink font-medium text-left">Book a Consultation</DialogTitle>
              <DialogDescription className="text-slate text-left">
                Share your details and we'll arrange everything for you.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={submit} className="space-y-6 mt-6">
              <div>
                <label className={labelCls}>Full Name *</label>
                <input data-testid="appt-name" className={inputCls} value={form.name} onChange={set("name")} placeholder="Your name" />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className={labelCls}>Phone *</label>
                  <input data-testid="appt-phone" className={inputCls} value={form.phone} onChange={set("phone")} placeholder="Mobile" />
                </div>
                <div>
                  <label className={labelCls}>Email</label>
                  <input data-testid="appt-email" type="email" className={inputCls} value={form.email} onChange={set("email")} placeholder="Optional" />
                </div>
              </div>
              <div>
                <label className={labelCls}>Department *</label>
                <select data-testid="appt-department" className={inputCls} value={form.department} onChange={set("department")}>
                  <option value="">Select department</option>
                  {DEPARTMENTS.map((d) => <option key={d.name} value={d.name}>{d.name}</option>)}
                </select>
              </div>
              <div>
                <label className={labelCls}>Preferred Doctor</label>
                <select data-testid="appt-doctor" className={inputCls} value={form.doctor} onChange={set("doctor")}>
                  <option value="">No preference</option>
                  {DOCTORS.map((d) => <option key={d.name} value={d.name}>{d.name} — {d.specialty}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className={labelCls}>Preferred Date *</label>
                  <input data-testid="appt-date" type="date" className={inputCls} value={form.preferred_date} onChange={set("preferred_date")} />
                </div>
                <div>
                  <label className={labelCls}>Preferred Time</label>
                  <input data-testid="appt-time" type="time" className={inputCls} value={form.preferred_time} onChange={set("preferred_time")} />
                </div>
              </div>
              <div>
                <label className={labelCls}>Message</label>
                <textarea data-testid="appt-message" className={inputCls + " resize-none"} rows={2} value={form.message} onChange={set("message")} placeholder="Describe your concern (optional)" />
              </div>
              <button
                type="submit"
                disabled={loading}
                data-testid="appointment-submit-button"
                className="w-full inline-flex items-center justify-center gap-3 bg-forest text-sand py-4 text-sm font-semibold tracking-wide transition-all hover:bg-forest-hover disabled:opacity-60"
              >
                {loading ? <><Loader2 className="animate-spin" size={16} /> Submitting…</> : <>Confirm Appointment <ArrowRight size={16} /></>}
              </button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};
