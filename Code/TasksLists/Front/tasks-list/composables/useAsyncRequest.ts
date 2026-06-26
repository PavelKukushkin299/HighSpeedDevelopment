type AsyncCallback<T> = (...params: unknown[]) => Promise<T>;

export const useAsyncRequest = <T>(cb: AsyncCallback<T>) => {
  const loading: Ref<boolean> = ref(false);
  const error: Ref<unknown | null> = ref(null);

  const load = async (...params: unknown[]): Promise<T | null> => {
    resetError();

    try {
      loading.value = true;

      return await cb(...params);
    } catch (e: unknown) {
      error.value = e;

      return null;
    } finally {
      loading.value = false;
    }
  };

  const resetError = () => {
    error.value = null;
  };

  return {
    loading,
    error,
    load,
    resetError,
  };
};
