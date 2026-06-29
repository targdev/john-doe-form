import { Router, Request, Response } from "express";
import customerRegistrationOrchestrator from "../orchestrators/customerRegistration";
import ListCustomersAgent from "../agents/listCustomersAgent";
import CacheAgent from "../agents/cacheAgent";

const customersRouter = Router();

customersRouter.post("/", async (req: Request, res: Response) => {
  const rawFormData = req.body;

  const result = await customerRegistrationOrchestrator(rawFormData);

  if (!result.ok) {
    return res.status(400).json({
      success: false,
      error: result.error,
    });
  }

  await CacheAgent.invalidateCustomerList();

  return res.status(201).json({
    success: true,
    message: "Cadastro realizado com sucesso!",
    customerId: result.customerId,
  });
});

customersRouter.get("/", async (req: Request, res: Response) => {
  const cachedCustomerList = await CacheAgent.getCustomerList();

  if (cachedCustomerList) {
    return res.status(200).json({
      success: true,
      customers: cachedCustomerList,
      fromCache: true,
    });
  }

  const result = await ListCustomersAgent.run();

  if (!result.success) {
    return res.status(500).json({
      success: false,
      error: result.error,
    });
  }

  await CacheAgent.setCustomerList(result.customers);

  return res.status(200).json({
    success: true,
    customers: result.customers,
    fromCache: false,
  });
});

export default customersRouter;
