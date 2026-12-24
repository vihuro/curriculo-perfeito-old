"use client";
import GridColumn from "@/components/gridColumn/GridColumn";
import Input from "@/components/input/Input";
import InputFile from "@/components/inputFile/InputFile";
import { useEffect, useState } from "react";
import styles from './page.module.css'
import PorcentGraph from "@/components/porcentGraph/PorcentGraph";
import { AnalyseMatch, OptimizeResume } from "@/services/ResumeService";
import NavBar from "@/components/navbar/NavBar";
import Button from "@/components/button/Button";
import { AiAnalysisResult } from "@/interfaces/ResumeService/AnalyzeResumeResponse";
import ViewPDF from "@/components/viewPdf/ViewPDF";

const base64ToBlob = (base64: string, type = 'application/pdf') => {
  const binaryString = window.atob(base64);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return new Blob([bytes], { type });
};

export default function Home() {
  const [linkJobVacancy, setLinkJobVacancy] = useState<string>("");
  const [descriptionJobVacancy, setDescriptionJobVacancy] = useState<null | string>(null);
  const [file, setFile] = useState<File | null>(null);
  const [porcentagem, setPorcentagem] = useState<number>(0);
  const [buttonAnlyseLoading, setButtonAnalyseLoading] = useState<boolean>(false);
  const [showMessage, setShowMessage] = useState<boolean>(false);
  const [message, setMessage] = useState<string>('');
  const [responseToIA, setResponseToIA] = useState<AiAnalysisResult | undefined>();
  const [actionsMessage, setActionsMessage] = useState<undefined | [
    {
      text: string,
      action: () => void
    },
    {
      text: string,
      action: (state: boolean) => void
    }
  ]>();
  const [typeMessage, setTypeMessage] = useState<'warning' | 'success' | 'error'>('warning')
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [base64Data, setBase64Data] = useState('');
  const [modalPDF, setModalPDF] = useState<boolean>(false);
  const [loadingOptimizeResume, setLoadingOptimizeResume] = useState<boolean>(false)

  useEffect(() => {
    // 1. Se não tem resposta da IA ainda, nem inicia o timer!
    if (!responseToIA || responseToIA.porcentagemMatch === undefined) {
      return;
    }

    let valorAtual = 0;
    const velocidade = 20;
    const alvo = responseToIA.porcentagemMatch;

    const timer = setInterval(() => {
      valorAtual += 1;

      if (valorAtual >= alvo) {
        setPorcentagem(alvo);
        clearInterval(timer);
      } else {
        setPorcentagem(valorAtual);
      }
    }, velocidade);

    return () => clearInterval(timer);
  }, [responseToIA]);


  useEffect(() => {
    if (!base64Data) return;

    const blob = base64ToBlob(base64Data);
    const url = URL.createObjectURL(blob);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPdfUrl(url);

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [base64Data]);

  async function optimizeResume() {
    try {
      setLoadingOptimizeResume(true)
      const response = await OptimizeResume({ DescriptionToJob: descriptionJobVacancy!, Resume: file as File })
      setBase64Data(response.dataResult[0].resume)
      setModalPDF(true)

    } catch {

      setTypeMessage('error')
      setActionsMessage(undefined)
      setMessage('Erro ao otimizar curriculo. Tente novamente mais tarde.')

    } finally {
      setTimeout(() => {
        setLoadingOptimizeResume(false)
      }, 200);
    }
  }

  async function AnalyseResume() {
    setResponseToIA(undefined)
    setPorcentagem(0);
    setActionsMessage(undefined)
    if (file === null || (descriptionJobVacancy?.length === 0 &&
      linkJobVacancy.length === 0)
    ) {
      setTypeMessage('warning')
      setMessage("Para iniciar a análise, você precisa inserir o link ou descrição da vaga e anexar um curriculo em PDF.")
      setShowMessage(true)
      return;
    }
    setButtonAnalyseLoading(true);

    try {

      const response = await AnalyseMatch({ DescriptionToJob: descriptionJobVacancy!, Resume: file as File })

      setResponseToIA(response.dataResult[0].responseToIA)
      if (response.dataResult[0].responseToIA.porcentagemMatch > 49) {
        setMessage(`Como seu match com a vaga é igual ou superior a 50% (${response.dataResult[0].responseToIA.porcentagemMatch}%), deseja criar um curriculo otimizado com base na descrição da vaga?`)
        setTypeMessage('success')
        setActionsMessage([
          {
            text: "Sim",
            action: optimizeResume
          },
          {
            text: "Não",
            action: () => setShowMessage(false)
          }
        ])
        setShowMessage(true)
      }

    } catch {
      setShowMessage(true);
      setTypeMessage('error')
      setMessage("Erro ao fazer match com a vaga. Tente novamente mais tarde.")
      setActionsMessage(undefined)
    }
    finally {
      setTimeout(() => {
        setButtonAnalyseLoading(false);
      }, 200);
    }
  }


  return (
    <div className="w-full h-screen flex relative">
      <NavBar
        message={message}
        showMessage={showMessage}
        setSwhoMessage={setShowMessage}
        actions={actionsMessage}
        typeMessage={typeMessage}
      >
        <ViewPDF closeView={setModalPDF} pdf={pdfUrl} base64Data={base64Data} viewlModal={modalPDF} />
        <div className={styles.panel}>
          <div className={styles.container_panel}>
            <div className={styles.leftBlock}>
              <div className="w-full h-full flex flex-col gap-5">
                <div className="w-full flex justify-center items-center h-55">
                  <h3 className="text-3xl">Vamos analisar seu perfil</h3>
                </div>
                <div>
                  <GridColumn
                    direction="column"
                  >
                    <Input
                      label="Link da vaga"
                      text={linkJobVacancy}
                      setText={setLinkJobVacancy}
                      obrigatory={descriptionJobVacancy?.length === 0}
                    />
                    <Input
                      label="Descrição da vaga"
                      text={descriptionJobVacancy ?? ""}
                      setText={setDescriptionJobVacancy}
                      obrigatory={linkJobVacancy.length === 0}
                      multiRow
                    />
                  </GridColumn>
                </div>
                <div >
                  <GridColumn>
                    <InputFile
                      label="Insira seu cúrriculo aqui"
                      file={file}
                      setFile={setFile}
                    />
                  </GridColumn>
                </div>
                <div >
                  <GridColumn>
                    <Button
                      text="Validar curriculo"
                      onClick={AnalyseResume}
                      loading={buttonAnlyseLoading}
                    />
                  </GridColumn>
                </div>
              </div>
            </div>
            <div className={styles.rightBlock}>
              <PorcentGraph porcentagem={porcentagem} />
              <div className="mb-5">
                <GridColumn direction="row" >
                  <Button 
                  onClick={optimizeResume} 
                  loading={loadingOptimizeResume} 
                  text="Gerar curriculo otimizado" 
                  disabled={responseToIA !== undefined &&
                            responseToIA.porcentagemMatch === 0 &&
                    (descriptionJobVacancy?.length === 0 ||
                      linkJobVacancy.length === 0
                    )
                  } />
                  <Button
                    onClick={() => setModalPDF(true)}
                    text="Vizualizar curriculo gerado"
                    disabled={pdfUrl === null}
                  />
                </GridColumn>
              </div>
              {responseToIA?.porcentagemMatch === 0 && (
                <Input
                  label="Status do match"
                  readonly
                  textList={[responseToIA?.statusMatch ?? '']}
                  warning
                />
              )}
              {responseToIA?.porcentagemMatch === 0 && (
                <Input
                  label="Parecer do consultor"
                  readonly
                  textList={[responseToIA?.parecerConsultor ?? '']}
                />
              )}
              <Input
                label="Pontos fortes"
                readonly
                textList={responseToIA?.pontosFortes}
              />
              <Input
                label="Habilidades faltantes"
                readonly
                textList={responseToIA?.habilidadesFaltantes}
              />
              <Input
                label="Fatores eliminatórios"
                readonly
                textList={responseToIA?.fatoresEliminatorios}
              />
              <Input
                label="Sugestões de melhoria"
                readonly
                textList={responseToIA?.sugestoesMelhoria}
              />
            </div>
          </div>
        </div>
      </NavBar>
    </div>
  );
}
