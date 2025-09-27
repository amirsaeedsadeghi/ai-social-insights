import { useState } from "react";
import { useAI } from "../hooks/useAI";
import CaptionForm from "../ui/CaptionForm";
import CaptionsCard from "../ui/CaptionsCard";
import ROICard from "../ui/ROICard";
import CalendarCard from "../ui/CalendarCard";
import toast from "react-hot-toast";

const Dashboard = () => {
  const { captions, roi, suggestion, loading, fetchCaptions, fetchROI, fetchNextPost } = useAI();
  const [date, setDate] = useState(new Date());

  const handleGenerate = async (formData) => {
    try {
      await fetchCaptions(formData);
    } catch {
      toast.error("Error generating captions");
    }
  };

  const handleCheckROI = async (caption) => {
    try {
      await fetchROI(caption);
    } catch {
      toast.error("Error checking ROI");
    }
  };

  const handleCopy = (caption) => {
    navigator.clipboard.writeText(caption);
    toast.success("Copied to clipboard!");
  };

  const handleDateChange = async (selectedDate) => {
    setDate(selectedDate);
    try {
      await fetchNextPost(selectedDate);
    } catch {
      toast.error("Error getting next post suggestion");
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
      <div className="lg:col-span-2 space-y-6">
        <CaptionForm onGenerate={handleGenerate} loading={loading} />
        <CaptionsCard captions={captions} onCopy={handleCopy} onCheckROI={handleCheckROI} />
      </div>
      <div className="space-y-6">
        <ROICard {...roi} />
        <CalendarCard date={date} onChange={handleDateChange} suggestion={suggestion} />
      </div>
    </div>
  );
};

export default Dashboard;