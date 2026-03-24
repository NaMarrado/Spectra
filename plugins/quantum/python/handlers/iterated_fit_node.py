from qutip import iterated_fit
import numpy as np

def handle_iterated_fit(params, inputs, request_id):
    data = inputs.get('data', {})
    xdata = np.array(data.get('x', data.get('taulist', data.get('tlist', []))))
    ydata = np.array(data.get('y', data.get('real', [])))
    num_params = int(params.get('num_params', 2))
    target_rmse = float(params.get('target_rmse', 1e-5))
    Nmax = int(params.get('n_max', 10))
    def exp_func(t, *args):
        result = 0
        for i in range(0, len(args), 2):
            result += args[i] * np.exp(-args[i+1] * t)
        return result
    rmse, fit_params = iterated_fit(exp_func, num_params, xdata, ydata, target_rmse=target_rmse, Nmax=Nmax)
    return {'value': {'rmse': float(rmse), 'parameters': fit_params.tolist()}}
