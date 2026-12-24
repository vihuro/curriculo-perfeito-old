import { ReturnDefaultProps } from "./../interfaces/ReturnDefault";
import { AnalyseMatchProps } from "@/interfaces/ResumeService/AnalyseMatch";
import api from "./ApiService";
import {
  AiAnalysisResult,
  AnalyzeResumeResponse,
} from "@/interfaces/ResumeService/AnalyzeResumeResponse";
import { IOptimizeResume } from "@/interfaces/ResumeService/OptimizeResume";

export const AnalyseMatch = async (
  request: AnalyseMatchProps,
): Promise<ReturnDefaultProps<AnalyzeResumeResponse>> => {
  const formData = new FormData();
  formData.append("DescriptionToJob", request.DescriptionToJob);
  formData.append("Resume", request.Resume);
  const response = (await api
    .post("v1/resume/analyze-match", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    })
    .then((res) => res.data)
    .catch((err) => {
      console.log(err);
    })) as ReturnDefaultProps<AnalyzeResumeResponse>;

  return response;
};

export const OptimizeResume = async ({
  DescriptionToJob,
  Resume,
}: {
  DescriptionToJob: string;
  Resume: File;
}) => {
  const formData = new FormData();
  formData.append("DescriptionToJob", DescriptionToJob);
  formData.append("Resume", Resume);

  const response = (await api
    .post("v1/resume/optimize", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    })
    .then((res) => res.data)
    .catch((err) => {
      console.log(err);
    })) as ReturnDefaultProps<IOptimizeResume>;

  return response;
};
