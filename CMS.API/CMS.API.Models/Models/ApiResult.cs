using System.Net;

namespace CMS.API.Models.Models
{
    public class ApiResult<T>
    {
        public int Status { get; set; }
        public string Message { get; set; }
        public T Data { get; set; }

        // Constructor for a successful response with data
        public ApiResult(T data)
        {
            Status = (int)HttpStatusCode.OK;
            Message = "Success";
            Data = data;
        }

        // Constructor for a custom response (e.g., Created)
        public ApiResult(T data, string message, HttpStatusCode status)
        {
            Status = (int)status;
            Message = message;
            Data = data;
        }

        // Constructor for an error or non-data response
        public ApiResult(string message, HttpStatusCode status)
        {
            Status = (int)status;
            Message = message;
            Data = default; // No data payload for errors
        }
    }
}