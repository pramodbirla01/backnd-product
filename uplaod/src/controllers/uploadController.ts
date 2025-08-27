import { Request, Response } from "express";
import { AppDataSource } from "../config/data-source";
import { Upload } from "../model/Upload";

const uploadRepository = AppDataSource.getRepository(Upload);

export const getUploadPage = async (req: Request, res: Response) => {
  const uploads = await uploadRepository.find({ order: { createdAt: "DESC" } });
  res.render("index", { uploads });
};

export const handleFileUpload = async (req: Request, res: Response) => {
  if (!req.file) {
    return res.status(400).send("No file uploaded.");
  }

  const newUpload = uploadRepository.create({
    filename: req.file.filename,
    filepath: req.file.path,
  });

  await uploadRepository.save(newUpload);

  res.redirect("/");
};
