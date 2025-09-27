import { useState } from "react";
import { generateCaption, estimateRoi, nextPost } from "../services/apiAI";

export const useAI = () => {
    const [captions, setCaptions] = useState([]);
    const [roi, setROI] = useState({});
    const [suggestion, setSuggestion] = useState("");
    const [loading, setLoading] = useState(false);

    // Generate captions
    const fetchCaptions = async (formData) => {
        setLoading(true);
        try {
            const { data } = await generateCaption(formData);
            setCaptions(data?.variants || []);
        } catch (err) {
            console.error("fetchCaptions error:", err.message);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    // Check ROI
    const fetchROI = async (caption) => {
        try {
            const { data } = await estimateRoi(caption);
            setROI(data || {});
        } catch (err) {
            console.error("fetchROI error:", err.message);
            throw err;
        }
    };

    // Next Post Suggestion
    const fetchNextPost = async (selectedDate) => {
        try {
            const formatted = selectedDate.toISOString().split("T")[0];
            const { data } = await nextPost(formatted);
            setSuggestion(data?.suggestion || "");
        } catch (err) {
            console.error("fetchNextPost error:", err.message);
            throw err;
        }
    };

    return {
        captions,
        roi,
        suggestion,
        loading,
        fetchCaptions,
        fetchROI,
        fetchNextPost,
    };
};
