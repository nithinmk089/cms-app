using AutoMapper;
using CMS.API.Models.Entities;
using CMS.API.Models.Models;

namespace CMS.API.Configurations
{
    public class MappingProfile : Profile
    {
        public MappingProfile()
        {
            CreateMap<ProductCreateDto, Product>();
            CreateMap<BlogArticleCreateDto, BlogArticle>();
            CreateMap<FaqCreateDto, FAQ>();
            CreateMap<ContentPageCreateDto, ContentPage>();
            CreateMap<MediaAssetCreateDto, MediaAsset>();
            CreateMap<ReleaseNoteCreateDto, ReleaseNote>();
            CreateMap<TestimonialCreateDto, Testimonial>();
            CreateMap<User, UserDto>();
            CreateMap<UserCreateDto, User>();
            CreateMap<UserUpdateDto, User>()
                .ForMember(dest => dest.PasswordHash, opt => opt.Ignore());
            CreateMap<ContactSubmissionDto, ContactSubmission>();
            CreateMap<Category, CategoryDto>();
            CreateMap<CategoryDto, Category>();
        }
    }
}
