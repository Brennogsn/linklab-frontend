"use client";

import { createContext, useCallback, useContext, useState, ReactNode } from "react";
import Modal from "@/components/Modal";
import CreateLinkModalContent from "@/components/CreateLinkModalContent";

type DashboardModalContextType = {
  abrirModal: () => void;
  /** Muda a cada link criado; use como dependência para recarregar os dados da página. */
  versaoLinks: number;
};

const DashboardModalContext = createContext<DashboardModalContextType | undefined>(undefined);

export function DashboardModalProvider({ children }: { children: ReactNode }) {
  const [modalAberto, setModalAberto] = useState(false);
  const [versaoLinks, setVersaoLinks] = useState(0);
  const fecharModal = useCallback(() => setModalAberto(false), []);

  return (
    <DashboardModalContext.Provider
      value={{ abrirModal: () => setModalAberto(true), versaoLinks }}
    >
      {children}
      <Modal aberto={modalAberto} aoFechar={fecharModal} titulo="Criar novo link">
        <CreateLinkModalContent onCriado={() => setVersaoLinks((v) => v + 1)} />
      </Modal>
    </DashboardModalContext.Provider>
  );
}

export function useDashboardModal() {
  const context = useContext(DashboardModalContext);
  if (!context) {
    throw new Error("useDashboardModal precisa estar dentro de um DashboardModalProvider");
  }
  return context;
}
