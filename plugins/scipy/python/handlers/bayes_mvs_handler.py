from scipy.stats import bayes_mvs


def handle_bayes_mvs(params, inputs, request_id):
    data = inputs.get('data', [])
    alpha = params.get('alpha', 0.9)

    mean_res, var_res, std_res = bayes_mvs(data, alpha=alpha)

    return {'result': {
        'mean_center': float(mean_res[0]),
        'mean_ci': [float(mean_res[1][0]), float(mean_res[1][1])],
        'var_center': float(var_res[0]),
        'var_ci': [float(var_res[1][0]), float(var_res[1][1])],
        'std_center': float(std_res[0]),
        'std_ci': [float(std_res[1][0]), float(std_res[1][1])],
    }}
