import React from "react";
import { useForm } from "react-hook-form";
import PropTypes from "prop-types";
import Card from "./Card";

const CaptionForm = ({ onGenerate, loading }) => {
  const { register, handleSubmit, formState: { errors } } = useForm();

  return (
    <Card value={{ badge: "Input" }}>
      <Card.Header>Generate Captions</Card.Header>
      <Card.Body>
        <form onSubmit={handleSubmit(onGenerate)} className="space-y-4">
          <input
            {...register("title", { required: "Title is required" })}
            placeholder="Title"
            className="border p-2 w-full rounded"
          />
          {errors.title && <p className="text-red-500 text-sm">{errors.title.message}</p>}

          <textarea
            {...register("description", { required: "Description is required" })}
            placeholder="Description"
            className="border p-2 w-full rounded"
          />
          {errors.description && <p className="text-red-500 text-sm">{errors.description.message}</p>}

          <select {...register("platform")} className="border p-2 w-full rounded">
            <option value="Facebook">Facebook</option>
            <option value="Instagram">Instagram</option>
            <option value="LinkedIn">LinkedIn</option>
          </select>

          <select {...register("lang")} className="border p-2 w-full rounded">
            <option value="English">English</option>
            <option value="Spanish">Spanish</option>
            <option value="Farsi">Farsi</option>
          </select>

          <Card.Actions>
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              {loading ? "Generating..." : "Generate"}
            </button>
          </Card.Actions>
        </form>
      </Card.Body>
      <Card.Footer>Fill out the form and let AI do the magic!</Card.Footer>
    </Card>
  );
};

CaptionForm.propTypes = {
  onGenerate: PropTypes.func.isRequired,
  loading: PropTypes.bool.isRequired,
};

export default CaptionForm;