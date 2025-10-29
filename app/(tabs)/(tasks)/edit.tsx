import { updateTask as updateTaskApi } from "@/apis/tasksApi";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { useForm } from "react-hook-form";
import { Alert, Text, View } from "react-native";
import * as yup from "yup";
import TaskForm from "../../../components/TaskForm";
import { TaskFormData, TaskPriority } from "../../../types";

// Schema tương tự Add
const schema = yup.object().shape({
  name: yup
    .string()
    .required("Tên công việc là bắt buộc")
    .min(3, "Tên phải có ít nhất 3 ký tự"),
  priority: yup
    .mixed<TaskPriority>()
    .oneOf(Object.values(TaskPriority))
    .required("Mức độ ưu tiên là bắt buộc"),
  description: yup.string().nullable(),
});

export default function EditTaskScreen() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const params = useLocalSearchParams() as unknown as TaskFormData & { id: string };

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<TaskFormData>({
    resolver: yupResolver(schema) as any,
    defaultValues: {
      name: params.name ?? "",
      priority: params.priority ?? TaskPriority.Medium,
      description: params.description ?? "",
    },
  });

  const { mutate: updateTaskMutate } = useMutation({
    mutationFn: (data: TaskFormData) => updateTaskApi(params.id, data),
    onSuccess: () => {
      Alert.alert("Thành công", "Cập nhật công việc thành công!");
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      router.back();
    },
    onError: (error: any) => {
      Alert.alert("Lỗi", error?.response?.data?.message ?? "Không thể cập nhật công việc");
    },
  });

  const onSubmit = handleSubmit((data: TaskFormData) => {
    console.log("Dữ liệu cập nhật (ID: " + params.id + "):", data);
    updateTaskMutate(data);
  });

  if (!params.id) {
    return (
      <View style={{ padding: 16 }}>
        <Text>Không tìm thấy công việc.</Text>
      </View>
    );
  }

  return <TaskForm control={control} errors={errors} onSubmit={onSubmit} isEdit />;
}
