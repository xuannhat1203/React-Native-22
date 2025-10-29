import axiosInstance from "@/utils/axiosInstance";

export const getAllTask = async () => {
    const response = await axiosInstance.get("tasks");
    return response.data?.data ?? response.data;
};

export const getTaskById = async (id: number | string) => {
    const response = await axiosInstance.get(`tasks/${id}`);
    return response.data?.data ?? response.data;
};

export const createTask = async (taskData: {
    name: string;
    priority: string;
    description: string;
}) => {
    const priorityMap: Record<string, string> = {
        "Thấp": "LOW",
        "Trung bình": "MEDIUM",
        "Cao": "HIGH",
    };

    const newData = {
        description: taskData.description,
        name: taskData.name,
        priority: priorityMap[taskData.priority] || taskData.priority,
        status: "PENDING",
    };
    const response = await axiosInstance.post("tasks", newData);
    return response.data?.data ?? response.data;
};

export const updateTask = async (
    id: number | string,
    taskData: {
        name?: string;
        priority?: string;
        description?: string;
    }
) => {
    const priorityMap: Record<string, string> = {
        "Thấp": "LOW",
        "Trung bình": "MEDIUM",
        "Cao": "HIGH",
    };

    const payload = {
        ...taskData,
        priority: taskData.priority
            ? priorityMap[taskData.priority] || taskData.priority
            : undefined,
    };

    const response = await axiosInstance.put(`tasks/${id}`, payload);
    return response.data?.data ?? response.data;
};

export const deleteTaskApi = async (id: number | string) => {
    const response = await axiosInstance.delete(`tasks/${id}`);
    return response.data?.data ?? response.data;
};
