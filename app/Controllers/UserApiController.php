<?php

namespace App\Controllers;

use App\Core\Controller;
use App\Core\Config;
use App\Core\ApiResponse;
use App\Models\User;

/**
 * متحكم المصادقة API - JWT (JSON Only)
 */
class UserApiController extends Controller
{
    private User $userModel;

    public function __construct()
    {
        $this->userModel = $this->model('User');
    }

    public function show() {
        $user = AuthApiController::requireAuth();
        try {
            return ApiResponse::success($this->userModel->findById($user['user_id']), 'تم الحصول على المستخددم بنجاح');
        } catch (\Throwable $th) {
            return ApiResponse::error("حدث خطاء: " . $th->getMessage);
        }
        
    }
}
