import redisClient from "../db/redisConnection";
import { Customer } from "../types/customer";

const CUSTOMERS_CACHE_KEY = "customers:list";
const CACHE_EXPIRATION_IN_SECONDS = 30;

const CacheAgent = {
  async getCustomerList(): Promise<Customer[] | null> {
    const cachedData = await redisClient.get(CUSTOMERS_CACHE_KEY);

    if (!cachedData) {
      return null;
    }

    return JSON.parse(cachedData) as Customer[];
  },

  async setCustomerList(customerList: Customer[]): Promise<void> {
    await redisClient.set(CUSTOMERS_CACHE_KEY, JSON.stringify(customerList), {
      EX: CACHE_EXPIRATION_IN_SECONDS,
    });
  },

  async invalidateCustomerList(): Promise<void> {
    await redisClient.del(CUSTOMERS_CACHE_KEY);
  },
};

export default CacheAgent;
