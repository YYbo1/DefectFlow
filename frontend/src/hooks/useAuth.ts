import { useNavigate } from 'react-router-dom';
import { useAuthStore, UserInfo } from '@/stores/useAuthStore';
import { login as loginApi, customerLogin as customerLoginApi, LoginParams } from '@/api/auth';

export function useAuth() {
  const navigate = useNavigate();
  const { user, isAuthenticated, setAuth, logout: storeLogout } = useAuthStore();

  const login = async (params: LoginParams) => {
    const res = await loginApi(params);
    setAuth(res.token, res.user);
    navigate('/my-tickets');
  };

  const customerLogin = async (params: LoginParams) => {
    const res = await customerLoginApi(params);
    setAuth(res.token, res.user);
    navigate('/customer/tickets');
  };

  const logout = () => {
    storeLogout();
    navigate('/login');
  };

  return {
    user,
    isAuthenticated,
    login,
    customerLogin,
    logout,
  };
}
