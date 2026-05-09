import { User, Mail, Phone, Calendar } from 'lucide-react';
import { useUserStore } from '../../stores/userStore';
import { Button, Input } from '../../components/common';

export const ProfileInfo = () => {
  const { user } = useUserStore();

  return (
    <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm">
      <h2 className="font-heading text-2xl font-semibold text-primary mb-6">
        个人资料
      </h2>

      <div className="flex flex-col md:flex-row gap-8 mb-8">
        <div className="flex flex-col items-center">
          {user?.avatar ? (
            <img
              src={user.avatar}
              alt={user.name}
              className="w-32 h-32 rounded-full object-cover mb-4"
            />
          ) : (
            <div className="w-32 h-32 rounded-full bg-accent flex items-center justify-center mb-4">
              <span className="text-4xl text-white font-medium">
                {user?.name[0]}
              </span>
            </div>
          )}
          <Button variant="outline" size="sm">
            更换头像
          </Button>
        </div>

        <div className="flex-1 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="用户名"
              defaultValue={user?.name || ''}
              leftIcon={<User className="w-4 h-4" />}
            />
            <Input
              label="邮箱"
              type="email"
              defaultValue={user?.email || ''}
              leftIcon={<Mail className="w-4 h-4" />}
            />
            <Input
              label="手机号"
              defaultValue={user?.phone || ''}
              leftIcon={<Phone className="w-4 h-4" />}
            />
            <Input
              label="注册时间"
              defaultValue={user?.createdAt || ''}
              disabled
              leftIcon={<Calendar className="w-4 h-4" />}
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <Button variant="accent">保存修改</Button>
      </div>
    </div>
  );
};
